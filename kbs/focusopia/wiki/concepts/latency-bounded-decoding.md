---
sources: [summaries/action-pretraining-robot-manipulation.md, summaries/functional-synthesis-embodied-agents.md, summaries/real-time-autoregressive-policies.md]
brief: Decoding constrained to meet deadlines in embodied-agent policy generation.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2320
focusopia_cluster_tags:
  - focusopia/cluster/latency-bounded-decoding-2320
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/latency-bounded-decoding-2320
---

# Latency-Bounded Decoding

## Definition
Latency-bounded decoding is a generation strategy that constrains autoregressive or code-based policy synthesis to complete within a strict time budget. Instead of allowing open-ended rollout, decoding is shaped so action or policy generation stays responsive enough for [[concepts/real-time-execution|real-time execution]] and deployment in interactive embodied systems.

## Why It Matters
For robot policies, latency is not just a convenience metric; it determines whether a system can react smoothly to new sensor input and changing task conditions. Without timing control, a policy may be accurate but too slow to use. Latency-bounded decoding addresses this by making generation predictable, deadline-aware, and suitable for time-sensitive robotics.

This matters both for direct action generation and for higher-level policy synthesis in embodied agents, where the system may need to produce executable code quickly enough to support online use.

## How It Works
Latency-bounded decoding limits how much work the decoder performs per inference step and how that work is structured. In the source document [[summaries/real-time-autoregressive-policies]], it appears as part of a recipe for making [[concepts/autoregressive-policies|autoregressive policies]] real-time capable:

- **Adjust the tokenization horizon** to limit how much action is generated per inference step.
- **Apply constrained decoding** so generation respects strict latency bounds.
- **Enable multi-trajectory decoding** to use the fixed compute budget more effectively.

The same general principle also shows up in code-policy synthesis for embodied agents. In [[summaries/functional-synthesis-embodied-agents]], the FCGraft framework reduces latency not by generating everything from scratch, but by reusing validated function-level code skeletons and their cached Transformer key-value states. Its **stitching** and **patching** operations are another form of latency-bounded generation: they minimize redundant prefill computation and restrict decoding to the smallest necessary region of code.

## Key Properties
- **Predictable runtime:** execution finishes within a known latency envelope.
- **Responsive control:** the policy can react to fresh observations more quickly.
- **Compatibility with autoregressive models:** avoids requiring a switch to diffusion-based policies.
- **Better deployment fit:** especially relevant for robotics systems that need both stability and immediate response.
- **Efficient code-policy synthesis:** in embodied agents, reuse of validated code and cached state can make policy generation both faster and more robust.

## In the Source Documents
In [[summaries/real-time-autoregressive-policies]], latency-bounded decoding is presented as a way to make autoregressive policies practical for real-time robotics across simulated and real-world settings. The core claim is that controlling decoding latency can allow autoregressive methods to outperform an equivalent flow-matching baseline while also improving task completion speed.

In [[summaries/functional-synthesis-embodied-agents]], the related challenge is not just action latency but **policy synthesis latency**. The FCGraft framework shows that a similar deadline-aware mindset can be applied to code generation for embodied agents: by grafting validated function caches and patching only the necessary regions, the system avoids redundant prefill work and achieves faster synthesis with better task success.

Taken together, these documents suggest that latency control is a general design principle for embodied intelligence systems, spanning both action decoding and executable policy generation.

## Related Concepts
- [[concepts/real-time-execution]]
- [[concepts/autoregressive-policies]]
- [[concepts/constrained-decoding]]
- [[concepts/vision-language-action-models]]
- [[concepts/embodied-agents]]
- [[concepts/code-policy-synthesis]]
- [[concepts/kv-cache-reuse]]
- [[summaries/real-time-autoregressive-policies]]
- [[summaries/functional-synthesis-embodied-agents]]

## Takeaway
Latency-bounded decoding turns variable-latency generation into a controlled, deadline-aware process, making both real-time robot control and fast embodied-agent code synthesis more practical.

See also: [[summaries/action-pretraining-robot-manipulation]]