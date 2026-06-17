---
sources: [summaries/closed-loop-reading-heuristics.md, summaries/ct-vam-vision-action-model.md, summaries/aha-wam-context-routing.md]
brief: Route task context from observations to the action policy only when needed.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2242
focusopia_cluster_tags:
  - focusopia/cluster/look-ahead-2242
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/look-ahead-1976
  - focusopia/cluster/verification-2216
  - focusopia/cluster/look-ahead-2242
---

# Observation-Guided Context Routing

## Overview
Observation-Guided Context Routing is a mechanism for selecting and delivering the most useful context to an action policy based on the current observations. In [[summaries/aha-wam-context-routing]], it appears as **Observation-Guided Video-Context Routing (OVCR)**, a key component of AHA-WAM’s asynchronous robot-control design. A related design appears in [[summaries/ct-vam-vision-action-model]] through **TARS (Thalamic Action Routing Stream)**, which routes action, visual, and task streams separately so that compact task conditions do not get overwhelmed by dense sensory tokens.

## Core Idea
In embodied control, the system may have rich latent context from a world model, video encoder, or prior execution state, but not all of that context is equally useful at every action step. Observation-guided routing uses the current sensory input to decide what context should be exposed to the action model.

This lets a system:
- reuse long-horizon world representations,
- avoid rerunning heavy context generators at action frequency,
- keep the action policy responsive to the current execution state,
- separate semantic reasoning from fast low-level control.

## How It Works in AHA-WAM
AHA-WAM separates control into two temporal roles:
- a **low-frequency video/world planner** that builds reusable context,
- a **high-frequency action expert** that executes short action chunks.

OVCR sits between them and routes layerwise latent context from the world branch to the action branch using observations as guidance. The routing is designed to preserve useful long-horizon information while filtering out less relevant near-term detail.

## How It Relates to CT-VAM
CT-VAM extends the same general principle into a more compact visuomotor policy setting. Rather than repeatedly processing raw language at high frequency, CT-VAM treats language as a lightweight task condition and focuses local execution on visual observations and proprioception. Its **TARS** decoder performs stream-separated conditional attention over:
- action tokens,
- visual tokens,
- task tokens.

This is a form of observation-guided routing because the model uses the current observation state to control how information is delivered into the policy. The result is a compact local executor that can support a cloud-edge style split, where large models handle high-level intent and the local policy handles fast closed-loop control.

## Why It Matters
Observation-guided routing is important because it helps bridge the gap between planning and execution in [[world-action models]] and [[vision-action models]]. It supports:
- **asynchronous execution**,
- **closed-loop control**,
- **lower compute cost**,
- **better use of long-horizon scene understanding**,
- **fast local control with lightweight task conditioning**.

In AHA-WAM, this contributes to strong manipulation performance while enabling higher control frequency and a speedup over prior methods. In CT-VAM, the same family of ideas helps a 68M-parameter model reach competitive LIBERO performance while reducing inference latency and remaining practical on resource-constrained robots.

## Key Characteristics
- **Observation-conditioned**: routing depends on the current visual or execution state.
- **Context-selective**: only the most relevant latent information is passed through.
- **Layerwise or stream-separated**: context can be exposed at multiple representation levels or via separate token streams.
- **Efficiency-oriented**: avoids repeated full inference through heavy planning modules.
- **Control-aware**: optimized for closed-loop robot manipulation and action-chunk execution.
- **Task-aware**: can preserve lightweight intent signals without reprocessing them at every step.

## Related Concepts
- [[summaries/aha-wam-context-routing]]
- [[summaries/ct-vam-vision-action-model]]
- [[world-action models]]
- [[vision-action models]]
- [[closed-loop control]]
- [[long-horizon planning]]
- [[context routing]]
- [[embodied AI]]
- [[Diffusion Transformer]]
- [[action chunks]]

See also: [[summaries/closed-loop-reading-heuristics]]