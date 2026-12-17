import AeroShards from "./AeroShards";

import React from "react";

export const Background = () => {
  return (
    <div className="absolute inset-0 z-0 h-full w-full overflow-hidden">
      <AeroShards
        shardColor="#896ABD"
        accentColor="#A855F7"
        placement="full"
        material="glass"
        markers="plus"
        count={1300}
        depthOfField={0.75}
        vignette={0.3}
        mouseInteraction
        pulseOnClick
        holdToGather
        lightMode={false}
        shardSize={1}
        spread={1}
        twist={1}
        billow={1}
        speed={1}
        scale={1}
        glow={0.35}
        grain={0.06}
        intro
        mouseStrength={0.6}
        parallax={0.5}
        paused={false}
        style={undefined}
        onError={undefined}
      />
    </div>
  );
};
