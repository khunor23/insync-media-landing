/* @jsx React.createElement */
/* INSYNC MEDIA — TweaksPanel: theme + density toggles */

function INSYNCTweaks() {
  const defaults = /*EDITMODE-BEGIN*/{
    "theme": "navy",
    "showCounter": true,
    "showMarquee": true,
    "primaryHue": 222,
    "limeAccent": true
  }/*EDITMODE-END*/;

  const [tweaks, setTweak] = useTweaks(defaults);

  // Apply theme
  useEffect(() => {
    document.body.setAttribute('data-theme', tweaks.theme === 'black' ? 'black' : 'navy');
  }, [tweaks.theme]);

  // Apply primary hue (just modulate brand-primary slightly)
  useEffect(() => {
    const hue = tweaks.primaryHue;
    const root = document.documentElement;
    if (hue !== 222) {
      root.style.setProperty('--brand-primary', `hsl(${hue}, 70%, 40%)`);
      root.style.setProperty('--brand-accent', `hsl(${hue}, 90%, 60%)`);
    } else {
      root.style.removeProperty('--brand-primary');
      root.style.removeProperty('--brand-accent');
    }
  }, [tweaks.primaryHue]);

  // Toggle marquee + counter
  useEffect(() => {
    document.querySelectorAll('[data-tweak="marquee"]').forEach(el => {
      el.style.display = tweaks.showMarquee ? '' : 'none';
    });
    document.querySelectorAll('[data-tweak="counter"]').forEach(el => {
      el.style.display = tweaks.showCounter ? '' : 'none';
    });
  }, [tweaks.showMarquee, tweaks.showCounter]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection title="Téma">
        <TweakRadio
          label="Color ecosystem"
          value={tweaks.theme}
          onChange={(v) => setTweak('theme', v)}
          options={[
            { label: 'Web Navy', value: 'navy' },
            { label: 'Social Black', value: 'black' }
          ]}
        />
      </TweakSection>

      <TweakSection title="Brand szín">
        <TweakSlider
          label="Primary hue"
          value={tweaks.primaryHue}
          min={200}
          max={260}
          step={1}
          onChange={(v) => setTweak('primaryHue', v)}
          suffix="°"
        />
      </TweakSection>

      <TweakSection title="Mozgó elemek">
        <TweakToggle
          label="Live counter (hero)"
          value={tweaks.showCounter}
          onChange={(v) => setTweak('showCounter', v)}
        />
        <TweakToggle
          label="Marquee szalag"
          value={tweaks.showMarquee}
          onChange={(v) => setTweak('showMarquee', v)}
        />
      </TweakSection>
    </TweaksPanel>
  );
}

window.INSYNCTweaks = INSYNCTweaks;
