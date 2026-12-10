
import React, { useEffect } from "react";

function InteractiveEffects() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) return;

    let darkMode = document.documentElement.getAttribute("data-theme") === "dark";
    let lastSparkle = 0;

    const createParticle = (x, y, floating = false) => {
      const particle = document.createElement("span");

      particle.className = floating
        ? "floating-particle"
        : "cursor-sparkle";

      particle.textContent = floating ? "" : "✦";
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;

      particle.style.setProperty(
        "--move-x",
        `${(Math.random() - 0.5) * 70}px`
      );

      particle.style.setProperty(
        "--move-y",
        `${(Math.random() - 0.5) * 70}px`
      );

      document.body.appendChild(particle);

      particle.addEventListener("animationend", () => {
        particle.remove();
      });
    };

    const handleThemeChange = () => {
      darkMode =
        document.documentElement.getAttribute("data-theme") === "dark";
    };

    const observer = new MutationObserver(handleThemeChange);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const handleMouseMove = (event) => {
      if (darkMode) return;

      const now = Date.now();

      if (now - lastSparkle < 45) return;
      lastSparkle = now;

      createParticle(event.clientX, event.clientY);
    };

    const handleTap = (event) => {
      for (let i = 0; i < 7; i++) {
        createParticle(event.clientX, event.clientY);
      }
    };

    let particleInterval;

    const startFloatingParticles = () => {
      if (particleInterval) clearInterval(particleInterval);

      if (darkMode) {
        particleInterval = setInterval(() => {
          createParticle(
            Math.random() * window.innerWidth,
            window.innerHeight + 10,
            true
          );
        }, 350);
      }
    };

    startFloatingParticles();

    observer.disconnect();

    const themeObserver = new MutationObserver(() => {
      handleThemeChange();
      startFloatingParticles();
    });

    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("pointerdown", handleTap);

    return () => {
      observer.disconnect();
      themeObserver.disconnect();
      clearInterval(particleInterval);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("pointerdown", handleTap);
      document.querySelectorAll(".floating-particle, .cursor-sparkle")
        .forEach((particle) => particle.remove());
    };
  }, []);

  return null;
}

export default InteractiveEffects;
