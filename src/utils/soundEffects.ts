/**
 * Web Audio API underwater ambient sound generator
 */

class UnderwaterSoundEngine {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private gainNode: GainNode | null = null;
  private noiseNode: AudioBufferSourceNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private bubbleInterval: any = null;

  private initCtx() {
    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public startAmbient() {
    try {
      this.initCtx();
      if (!this.ctx || this.isPlaying) return;

      // Create pink noise buffer for deep ocean swell
      const bufferSize = this.ctx.sampleRate * 3;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
        b6 = white * 0.115926;
      }

      this.noiseNode = this.ctx.createBufferSource();
      this.noiseNode.buffer = buffer;
      this.noiseNode.loop = true;

      // Low pass filter for underwater muffled resonance
      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.setValueAtTime(180, this.ctx.currentTime);

      // LFO filter modulation for ocean waves movement
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.setValueAtTime(0.12, this.ctx.currentTime); // slow wave period ~8s
      lfoGain.gain.setValueAtTime(80, this.ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(this.filterNode.frequency);
      lfo.start();

      this.gainNode = this.ctx.createGain();
      this.gainNode.gain.setValueAtTime(0.15, this.ctx.currentTime);

      this.noiseNode.connect(this.filterNode);
      this.filterNode.connect(this.gainNode);
      this.gainNode.connect(this.ctx.destination);

      this.noiseNode.start();
      this.isPlaying = true;

      // Periodic scuba regulator bubble pops
      this.startBubbles();
    } catch (e) {
      console.warn('Audio Context error:', e);
    }
  }

  private triggerBubble() {
    if (!this.ctx || !this.isPlaying) return;

    try {
      const osc = this.ctx.createOscillator();
      const bubbleGain = this.ctx.createGain();

      const freq = 400 + Math.random() * 600; // 400 - 1000 Hz
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      // Pitch ramp up for bubble pop
      osc.frequency.exponentialRampToValueAtTime(freq + 300, this.ctx.currentTime + 0.08);

      bubbleGain.gain.setValueAtTime(0.01, this.ctx.currentTime);
      bubbleGain.gain.linearRampToValueAtTime(0.08, this.ctx.currentTime + 0.02);
      bubbleGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.09);

      osc.connect(bubbleGain);
      if (this.gainNode) {
        bubbleGain.connect(this.gainNode);
      } else {
        bubbleGain.connect(this.ctx.destination);
      }

      osc.start();
      osc.stop(this.ctx.currentTime + 0.1);
    } catch (e) {
      // ignore
    }
  }

  private startBubbles() {
    this.stopBubbles();
    this.bubbleInterval = setInterval(() => {
      if (Math.random() > 0.4) {
        this.triggerBubble();
        setTimeout(() => this.triggerBubble(), 120 + Math.random() * 150);
        setTimeout(() => this.triggerBubble(), 280 + Math.random() * 200);
      }
    }, 3500);
  }

  private stopBubbles() {
    if (this.bubbleInterval) {
      clearInterval(this.bubbleInterval);
      this.bubbleInterval = null;
    }
  }

  public stopAmbient() {
    this.stopBubbles();
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.5);
      setTimeout(() => {
        if (this.noiseNode) {
          this.noiseNode.stop();
          this.noiseNode.disconnect();
          this.noiseNode = null;
        }
        this.isPlaying = false;
      }, 500);
    } else {
      this.isPlaying = false;
    }
  }

  public toggleAmbient(): boolean {
    if (this.isPlaying) {
      this.stopAmbient();
      return false;
    } else {
      this.startAmbient();
      return true;
    }
  }

  public updateDepthTone(depthMeters: number) {
    if (!this.ctx || !this.filterNode || !this.isPlaying) return;
    // Lower frequency cutoff as depth increases
    const minCutoff = 80;
    const maxCutoff = 350;
    const depthRatio = Math.min(1, depthMeters / 3000);
    const targetFreq = maxCutoff - depthRatio * (maxCutoff - minCutoff);
    this.filterNode.frequency.setTargetAtTime(targetFreq, this.ctx.currentTime, 0.5);
  }
}

export const soundEngine = new UnderwaterSoundEngine();
