---
sources: [summaries/rep2a-thermal-scheduling-22031974.md]
brief: Storage that captures heat for later use to smooth energy and process operations.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2241
focusopia_cluster_tags:
  - focusopia/cluster/b-rep-grounding-2241
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/data-driven-control-1622
  - focusopia/cluster/b-rep-grounding-1974
  - focusopia/cluster/b-rep-grounding-2241
---

# Thermal Energy Storage

Thermal energy storage (TES) is a method for capturing heat when it is available and releasing it later when demand rises or supply becomes intermittent. It is used to improve flexibility, stabilize operating conditions, and reduce dependence on direct real-time energy input.

## Core idea

Unlike batteries, which store electricity, TES stores thermal energy directly as heat. This can be done with sensible heat, latent heat, or thermochemical mechanisms. In industrial systems, TES is especially valuable when a process needs steady temperature control even if the upstream energy supply varies.

## Why it matters

TES helps systems:

- buffer supply and demand mismatches
- reduce start-stop cycling in thermal equipment
- improve process stability and equipment lifetime
- lower reliance on oversized electrical storage or backup generation
- increase economic value under variable renewable supply

## Example from the source document

In [[summaries/rep2a-thermal-scheduling-22031974]], molten-salt thermal energy storage (MS-TES) is integrated into the ammonia synthesis loop of a renewable power-to-ammonia system. The key role of MS-TES is to decouple fluctuating hydrogen supply from the thermal dynamics of the ammonia synthesis reactor.

### What MS-TES does in that system

- maintains hot standby conditions
- supports reactor start-up and low-load operation
- reduces temperature cycling in the ammonia synthesis reactor
- improves flexibility when wind and solar output changes
- reduces the need for very large battery energy storage

### Main finding

The source shows that adding MS-TES can provide near-equivalent performance to a larger battery-heavy configuration, but with lower investment cost and improved economics. It also helps avoid reactor start-up and shutdown events under variable renewable conditions.

## Related concepts

- [[concepts/renewable-ammonia-systems]]
- [[concepts/hydrogen-storage]]
- [[concepts/battery-energy-storage]]
- [[concepts/industrial-process-flexibility]]
- [[concepts/robust-scheduling-under-uncertainty]]
- [[concepts/mixed-integer-linear-programming]]
- [[concepts/information-gap-decision-theory]]

## Relationship to other concepts

TES often works alongside [[concepts/hydrogen-storage]] and [[concepts/battery-energy-storage]] in hybrid energy systems. The distinction is that TES directly addresses thermal inertia and temperature stability, which can be critical in processes such as ammonia synthesis, concentrated solar power, industrial heating, and other heat-sensitive operations.

## In practice

TES is useful when:

- a process has strict temperature constraints
- renewable electricity is variable
- thermal shocks or cycling damage equipment
- flexibility must be achieved without excessive battery expansion

In the source paper, these conditions appear in a renewable ammonia production setting, where thermal buffering becomes a key enabler of stable and economical operation.