---
sources: [summaries/labvla-lab-grounding.md, summaries/ir-sim-skill-native-simulator.md]
brief: Robot scenarios defined in structured config rather than custom code.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2048
focusopia_cluster_tags:
  - focusopia/cluster/declarative-robot-scenarios-2048
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/declarative-robot-scenarios-2048
---

# Declarative Robot Scenarios

Declarative robot scenarios are simulation setups defined through structured configuration, such as YAML files, instead of hand-written simulator code. The key idea is that the robot, environment, sensing, collision logic, and behavior modules can all be described as data, making scenarios easier to create, reproduce, modify, and share.

This concept is central to [[summaries/ir-sim-skill-native-simulator]], where IR-SIM uses YAML configuration files to define mobile robot kinematics, geometric collision checking, LiDAR sensing, visualization, and behavior modules. That design turns simulation from an engineering-heavy task into a promptable and automatable workflow.

## Why it matters

Declarative scenarios lower the barrier to robotics experimentation. Instead of building each environment with custom code, researchers can:

- generate scenarios from natural language
- rapidly prototype navigation tasks
- benchmark algorithms in repeatable conditions
- reuse the same scenario definition across tools and environments
- bridge from lightweight simulation to higher-fidelity simulators and even real-world deployment

This makes declarative scenario design especially useful for [[concepts/skill-native-simulation]] and [[concepts/llm-assisted-robotics]], where an agent or model can assemble experiments directly from structured specs.

## Core properties

### 1. Data-defined setup
The scenario is represented as configuration data rather than procedural code. In IR-SIM, this includes the robot model, sensing stack, collision geometry, and visual presentation.

### 2. Reproducibility
Because the full scenario is encoded in files, experiments are easier to reproduce, compare, and audit. The same configuration can be reused for benchmarking and training.

### 3. Promptability
Declarative scenarios can be generated or edited from text prompts, which supports AI-assisted robotics workflows and reduces manual simulator editing.

### 4. Portability
A structured description can serve as an interchange layer between lightweight prototyping and more realistic simulation or deployment environments.

## Relationship to IR-SIM

IR-SIM is an example of declarative robot scenarios applied to navigation simulation. Its YAML-first architecture enables:

- scenario construction from natural language
- automated benchmarking of navigation and social navigation policies
- training data generation for learning methods
- linking prototyping workflows to higher-fidelity simulation

## Related concepts

- [[concepts/skill-native-simulation]]
- [[concepts/reproducible-robotics-workflows]]
- [[concepts/robot-navigation-benchmarking]]
- [[concepts/llm-assisted-robotics]]
- [[summaries/ir-sim-skill-native-simulator]]


See also: [[summaries/labvla-lab-grounding]]