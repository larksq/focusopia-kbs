---
source_original_title: "Rethinking Network Topologies for Cost-Effective Mixture-of-Experts LLM Serving"
source_nickname_protocol: "focusopia/source-note-nickname/v1"
source_note_id: "moe-serving-topologies-c50e3209"
source_nickname: "MoE Serving Topologies"
doc_type: short
full_text: sources/moe-serving-topologies-c50e3209.md
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2239
focusopia_cluster_tags:
  - focusopia/cluster/society-5-0-2239
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/society-5-0-1613
  - focusopia/cluster/society-5-0-1973
  - focusopia/cluster/society-5-0-2213
  - focusopia/cluster/society-5-0-2239
---

# MoE Serving Topologies

## Summary
This paper studies the network economics of serving mixture-of-experts (MoE) large language models at cluster scale. The core question is whether expensive high-bandwidth scale-up networks are truly required to support MoE inference, given that communication already consumes a substantial share of serving runtime.

The authors present a cross-layer analysis that compares four XPU topologies: [[concepts/scale-up-networks|scale-up]], [[concepts/scale-out-networks|scale-out]], [[concepts/3d-torus-topologies|3D torus]], and [[concepts/3d-full-mesh-topologies|3D full-mesh]]. Their results show that lower-cost switchless topologies can outperform scale-up networks on cost-effectiveness across all evaluated serving scenarios.

## Key Findings
- Switchless topologies improve cost-effectiveness by **20.6% to 56.2%** versus scale-up.
- The **3D full-mesh** topology is **Pareto-optimal** in the performance-cost tradeoff.
- Existing scale-up link bandwidths appear **over-provisioned** for MoE serving.
- Reducing link bandwidth can improve throughput per cost by **up to 27%**.
- A forward-looking analysis of upcoming GPU generations suggests the advantage of switchless networks will likely persist.

## Why It Matters
The paper challenges the assumption that MoE serving requires premium interconnect infrastructure. Instead, it suggests that [[concepts/network-topology-optimization|network topology optimization]] and careful bandwidth sizing may deliver better economic efficiency than simply buying more expensive hardware.

For infrastructure planning, the work implies that the best serving design is not necessarily the fastest network, but the one with the best [[concepts/performance-cost-tradeoff|performance-cost tradeoff]] for the target workload.

## Main Concepts
- [[concepts/mixture-of-experts-llm-serving|Mixture-of-experts LLM serving]]
- [[concepts/communication-bottlenecks|Communication bottlenecks]]
- [[concepts/network-topology-optimization|Network topology optimization]]
- [[concepts/cost-effectiveness|Cost-effectiveness]]
- [[concepts/switchless-networks|Switchless networks]]
- [[concepts/performance-cost-tradeoff|Performance-cost tradeoff]]

## Takeaway
For MoE inference deployments, lower-cost switchless fabrics may offer a better economic fit than high-end scale-up networks, and current bandwidth provisioning may be higher than necessary for maximizing throughput per dollar.


## Related Concepts
- [[concepts/network-topology-optimization]]
- [[concepts/switchless-networks]]
- [[concepts/performance-cost-tradeoff]]
- [[concepts/technology-forecasting]]
- [[concepts/capacity-planning-simulation]]
- [[concepts/cluster-reliability-modeling]]
- [[concepts/optimization-based-finance-evaluation]]
