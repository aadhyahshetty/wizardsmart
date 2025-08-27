import React from 'react'

export default function About() {
  return (
    <div className="max-w-4xl mx-auto py-16 px-6 space-y-12 text-center">
      <h1 className="text-5xl font-bold magic-text">
        The Tale of Wizards of Waverly Place
      </h1>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold magic-text">Chapter I: The Beginning</h2>
        <p className="text-[#c5c6c7] leading-relaxed">
          In the heart of forgotten realms,{" "}
          <span className="magic-hover">Wizards of Waverly Place (WWP)</span>{" "}
          emerged from starlight and shadows. Every artifact, every potion, every wand you see here was forged with stories untold.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold magic-text">Chapter II: The Hidden Chamber</h2>
        <p className="text-[#c5c6c7] leading-relaxed">
          Legends whisper of a <span className="magic-hover">secret portal</span>, a chamber sealed by riddles. 
          Only those who answer truthfully may pass, their path lit by glowing runes and ancient magic.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-3xl font-bold magic-text">Chapter III: The Living Lore</h2>
        <p className="text-[#c5c6c7] leading-relaxed">
          Hover over each artifact within <span className="magic-hover">WWP</span> and you shall hear their whispers — 
          stories of triumph, love, and peril waiting for the right soul to carry them forth.
        </p>
      </section>

      <p className="text-[#66fcf1] italic">Will you be the one to continue the tale?</p>
    </div>
  )
}
