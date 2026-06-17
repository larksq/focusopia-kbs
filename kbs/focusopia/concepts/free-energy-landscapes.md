---
sources: [summaries/sars-cov-2-pseudoknot-binding-c1a5dbcc.md]
brief: Energy-shape maps showing stable states and transition barriers.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2241
focusopia_cluster_tags:
  - focusopia/cluster/b-rep-grounding-2241
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/b-rep-grounding-1616
  - focusopia/cluster/b-rep-grounding-1945
  - focusopia/cluster/b-rep-grounding-1974
  - focusopia/cluster/b-rep-grounding-2215
  - focusopia/cluster/b-rep-grounding-2241
---

# Free-Energy Landscapes

## Overview
A **free-energy landscape** is a map of the probable conformations of a physical system expressed in terms of free energy. Valleys correspond to stable or metastable states, while ridges represent barriers between them. In molecular systems, these landscapes are used to understand which structures are favored, how easily the system moves between them, and how external factors such as ligands or environmental conditions reshape those states.

Free-energy landscapes are especially important in [[concepts/molecular-dynamics-analysis]] and [[concepts/collective-variables]], where simulation data are projected into low-dimensional coordinates that reveal slow structural changes.

## Core idea
In a molecular dynamics setting, a free-energy landscape answers questions like:
- Which conformations are most stable?
- What intermediate states connect them?
- How large are the barriers between states?
- How do ligands or mutations alter the balance between states?

The landscape is typically constructed from sampled trajectories and interpreted as a thermodynamic summary of the system’s behavior.

## Why the concept matters
Free-energy landscapes turn complex motion into an interpretable picture of molecular behavior. They help researchers distinguish:
- stable folds vs. unstable folds
- local fluctuations vs. genuine conformational transitions
- topology-dependent effects vs. ligand-specific effects

This makes them a key tool for studying structured biomolecules and drug interactions, including RNA-targeted compounds.

## Example from the source document
In [[summaries/sars-cov-2-pseudoknot-binding-c1a5dbcc]], free-energy landscapes were used to compare the SARS-CoV-2 RNA pseudoknot under different conditions:

- **Threaded vs. unthreaded topology**
- **Merafloxacin and analogs**
- **Neutral vs. zwitterionic protonation states**

The landscapes showed that ligand-induced destabilization depends strongly on topology:
- In the **threaded** pseudoknot, destabilization mainly affected the **S2 stem**.
- In the **unthreaded** pseudoknot, the destabilization shifted to the **S1 and S3 stems**.
- The **zwitterionic merafloxacin** form imposed slow dynamics on the otherwise featureless unthreaded topology.

These results show how free-energy landscapes can expose distinct mechanistic regimes that are not obvious from raw trajectories alone.

## Relation to other concepts
Free-energy landscapes are closely connected to:
- [[concepts/thermodynamics-driven-machine-learning]]
- [[concepts/machine-learning-for-molecular-dynamics]]
- [[concepts/structured-rna-dynamics]]
- [[concepts/rna-targeted-drug-design]]
- [[concepts/collective-variables]]

They are often the final interpretive layer after learning a better coordinate system for the dynamics.

## Practical interpretation
When reading a free-energy landscape, look for:
- **Basins**: likely stable conformations
- **Saddles / barriers**: transition difficulty
- **Landscape roughness**: competing microstates or flexible motion
- **Condition-dependent shifts**: evidence that ligands, protonation, or topology change the system’s thermodynamic preferences

## Takeaway
Free-energy landscapes provide the thermodynamic view of molecular dynamics: they reveal which conformations dominate, how transitions occur, and how binding events reshape structural stability and slow motion.