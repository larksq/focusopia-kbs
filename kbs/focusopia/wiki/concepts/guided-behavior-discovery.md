---
sources: [summaries/diffusion-behavior-discovery.md]
brief: Methods that discover rare valid behaviors beyond dominant demonstrations.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2057
focusopia_cluster_tags:
  - focusopia/cluster/guided-behavior-discovery-2057
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/guided-behavior-discovery-2057
---

# Guided Behavior Discovery

Guided behavior discovery is a robotics learning approach focused on finding **valid but underrepresented actions or trajectories** that standard imitation or generative sampling tends to miss. Rather than only reproducing the most common demonstrations, it deliberately searches for alternative solutions, repairs them if needed, and turns them into new training data.

## Core idea
In many robotics settings, [[concepts/diffusion-policies]] learn multimodal action distributions from demonstrations. But when data is limited, ordinary sampling often collapses toward dominant behaviors and neglects rare modes. Guided behavior discovery addresses this by combining:

- **Targeted exploration** toward promising but rare trajectories
- **Corrective refinement** to keep samples executable
- **Retraining loops** that absorb newly found behaviors back into the policy

## How it works
A typical guided behavior discovery pipeline, as described in [[summaries/diffusion-behavior-discovery]], includes:

1. **Sample candidate trajectories** from a diffusion policy.
2. **Apply guidance** to steer samples toward underrepresented modes.
3. **Use Feynman-Kac-style correctors** to systematically bias exploration toward promising regions.
4. **Refine trajectories** with sampling-based trajectory optimization so they remain feasible.
5. **Add the repaired trajectories back into training** and retrain the policy.

This creates a loop that discovers, repairs, and learns from new behaviors.

## Why it matters
Guided behavior discovery is important because it helps robotic systems:

- move beyond the most common demonstrations,
- uncover diverse task solutions,
- avoid infeasible samples that pure guidance can produce,
- and build richer behavioral repertoires from sparse data.

## Related ideas
- [[concepts/diffusion-policies]] — generative control policies that model multimodal actions
- [[concepts/feynman-kac-methods]] — a correction mechanism for guided sampling
- [[concepts/physical-general-intelligence]] — broader goal area that benefits from richer robotic behavior discovery
- [[concepts/robot-vla]] — robotics foundation models and action learning systems
- [[summaries/diffusion-behavior-discovery]] — source summary for the paper *Guided Discovery of New Behaviors using Diffusion Policies*

## Summary
Guided behavior discovery is a strategy for systematically mining rare yet executable robot behaviors from generative policies, then feeding those behaviors back into learning to expand what the policy can do.