---
doc_type: short
full_text: sources/2133 - Push-and-Step - From RL-Based Balance Recovery to Physical Simulation of Dense Crowds.md
---

# 2133. Push-and-Step: From RL-Based Balance Recovery to Physical Simulation of Dense Crowds

**Source type:** CVPR 2026 accepted paper
**Paper title:** Push-and-Step: From RL-Based Balance Recovery to Physical Simulation of Dense Crowds
**Venue:** CVPR 2026
**Source links:**
- CVF OpenAccess: https://openaccess.thecvf.com/content/CVPR2026/html/Jensen_Push-and-Step_From_RL-Based_Balance_Recovery_to_Physical_Simulation_of_Dense_CVPR_2026_paper.html
- PDF: https://openaccess.thecvf.com/content/CVPR2026/papers/Jensen_Push-and-Step_From_RL-Based_Balance_Recovery_to_Physical_Simulation_of_Dense_CVPR_2026_paper.pdf

## Abstract-backed summary

We present a physics-based method for simulating full-body agents that recover balance by stepping
or applying contact forces after being perturbed in dense crowds. While traditional 2D crowd
simulations focus on navigation and social interactions in moderately dense settings, interactions
in highly dense environments are predominantly physical, leading to push propagation, falls, and
potential hazards. Existing models cannot capture how forces are transmitted through the body at the
limb level. To address this, we use physics-based anthropomorphic simulations combined with a
two-stage deep reinforcement learning framework. In the first stage, a policy is pre-trained using
reference motion data and general balance rewards, enabling agents to handle a wide range of
perturbations. In the second stage, an adaptive phase refines the policy to allow socially aware
interactions, using hand contacts for stabilization guided by an online heuristic targeting
neighbors' shoulders based on mechanical efficiency and collision risk. Ablation studies validate
the training framework and reward components, and simulations reproduce trends observed in empirical
studies of push propagation. Our method scales to large populations, offering new opportunities to
study safety and collective behavior in dense crowds.

## Key concepts

- [[concepts/physics-informed-learning|Physics-Informed Learning]]
- [[concepts/world-models|World Models]]

## Source note

- [[sources/2133 - Push-and-Step - From RL-Based Balance Recovery to Physical Simulation of Dense Crowds]]

## Notes

- The paper is an accepted CVPR 2026 contribution.
- The local PDF was not downloaded; the CVF PDF URL is preserved for provenance.
- Authors: Jensen, Alexis, Xu, Pei, Karamouzas, Ioannis, Pontonnier, Charles, Pettré, Julien

