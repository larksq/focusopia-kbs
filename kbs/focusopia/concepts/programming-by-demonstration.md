---
sources: [summaries/solution-nanoparticle-synthesis-c03c6a13.md]
brief: Teaching systems by showing tasks so they can reuse learned procedures
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2246
focusopia_cluster_tags:
  - focusopia/cluster/e-graphs-2246
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/e-graphs-1621
  - focusopia/cluster/e-graphs-1949
  - focusopia/cluster/e-graphs-1980
  - focusopia/cluster/e-graphs-2219
  - focusopia/cluster/e-graphs-2246
---

# Programming by Demonstration

Programming by Demonstration (PbD) is a method for teaching a system by showing it how to perform a task, rather than hand-coding the task step by step. The system observes one or more demonstrations, extracts the relevant constraints, structure, or procedures, and then reuses that knowledge to execute similar tasks in new settings.

## Core idea
PbD shifts the burden of specification from the programmer to the demonstrator. Instead of writing a complete plan, a domain expert performs the task once, edits a prototype, or provides examples of the desired outcome, and the system infers the structure needed to reproduce it. This is especially useful when the task involves subtle physical, interactive, creative, or procedural constraints that are difficult to express directly in code.

PbD can take several forms:
- In classic robotics settings, the system learns motion constraints from kinesthetic or teleoperated examples.
- In software and interface settings, the system learns reactive behavior from user interactions with a mockup or prototype.
- In more abstract settings, it learns task structure from paired examples of actions, instructions, or outcomes.
- In creative authoring tools, the system learns domain mechanics or editing rules from examples of the desired behavior.
- In VR-based robotics, the system can infer task semantics from human actions performed in a simulated environment and compile them into executable robot programs.

In all cases, the goal is the same: turn examples into reusable procedural knowledge.

## Why it matters
PbD is valuable when:
- the task is long-horizon and multi-step,
- the environment varies across runs,
- the user is an expert in the domain but not in the implementation language,
- the system must generalize from limited examples,
- the desired behavior is easier to show than to specify formally.

It is a practical bridge between human expertise and machine execution, and it often appears alongside [[concepts/symbolic-reasoning]], [[concepts/compositional-reasoning]], and [[concepts/program-synthesis]] when learned actions need to be reused as structured building blocks.

## In the source documents
In [[summaries/solution-nanoparticle-synthesis-c03c6a13]], PbD is used to automate solution-based nanoparticle synthesis. The robot must perform laboratory actions such as:
- pick-and-place,
- pouring,
- turning a knob,
- periodic visual inspection.

The paper emphasizes that some of these actions impose geometric and kinematic constraints on the robot's end-effector. Rather than manually encoding those constraints, the system learns them from a single demonstration. This makes it possible for chemists to adapt the robot to new protocols and setups without needing deep robotics expertise.

In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0383__towards-no-code-programming-of-cobots-experiments-with-code-synthesis-by-large-c]], PbD appears in a more conversational and code-centric form. Instead of directly demonstrating motion, a user describes how a cobot should assemble a structure in natural language, and the system synthesizes the underlying code from in-context examples. This reframes PbD as instruction-based program induction: the example-driven learning signal comes from paired target structures, example instructions, and example code.

That paper introduces the [[concepts/repetitive-assembly-task]] (RATS), a 2D assembly benchmark designed to simulate industrial cobot programming scenarios. The key finding is that large language models can generate accurate first-order code, meaning direct instruction sequences, but struggle with higher-order code such as loops and reusable functions. This highlights a central PbD limitation: systems may imitate procedures well, but still fail to infer the abstractions needed for robust reuse.

In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0449__redemon-ui-reactive-synthesis-by-demonstration-for-web-ui]], PbD is applied to web UI synthesis. ReDemon UI lets users provide a static mockup with event-handler holes, then demonstrate intended runtime behavior by interacting with the rendered UI and editing the sketch. From these demonstrations, the system identifies reactive data and synthesizes a React program with correct state-update logic.

This version of PbD is especially notable because it bridges design workflows and program synthesis. The user is not demonstrating robot motion or writing full code; instead, they are demonstrating interface behavior. ReDemon UI uses enumerative synthesis for simpler UIs and LLM-based synthesis for more complex ones, showing how PbD can be paired with [[concepts/llm-hybrid-systems]] when the space of possible behaviors becomes too large for search alone.

In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0680__mechanic-maker-accessible-game-development-via-symbolic-learning-program-synthes]], PbD appears as a creative-accessibility mechanism for game development. Mechanic Maker lets users create a wide range of game mechanics without programming by providing examples of desired mechanics rather than writing code. A backend symbolic learning system synthesizes game mechanics from those examples.

The paper's user study found that participants' ability to use the tool was unrelated to programming ability, which is an important PbD result: example-driven specification can make a technical creative workflow accessible to people with different levels of coding experience. In this setting, the demonstrated behavior is not motion or UI interaction, but game mechanics themselves. That broadens PbD from embodiment and interfaces into expressive creative systems.

In [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0999__knowledge-driven-robot-program-synthesis-from-human-vr-demonstrations]], PbD is extended to human demonstrations captured in virtual reality. The system automatically generates executable robot control programs from VR task demonstrations by combining common-sense knowledge, game-engine-based physics, expressive task representations, automatic path planning, and code generation inside a cognitive architecture.

This work is important because it treats demonstrations not just as trajectories to imitate, but as evidence for semantic task interpretation. The robot shopping-assistant scenario shows how PbD can support force-sensitive fetch-and-place tasks in open-ended real-world manipulation. It also highlights a knowledge-driven version of PbD, where world knowledge and symbolic structure help convert human example behavior into executable robot programs.

## Key technical features
- **Single-demonstration learning**: constraints can sometimes be extracted from one example.
- **Interaction-driven specification**: users can demonstrate behavior directly in a UI, prototype, or VR environment.
- **Reusable primitives**: learned skills can be parameterized and reused.
- **Generalization across setups**: the representation remains robust when grasp placement, layout, context, or game setup changes.
- **Task composition**: primitives are combined according to the protocol to produce a full plan.
- **Example-driven code synthesis**: natural-language examples or interaction traces can stand in for physical demonstrations when the task is specified conversationally or visually.
- **Reactive state inference**: for UIs, the system must infer which data is reactive and how events update application state.
- **Procedural abstraction gap**: models may handle direct sequences but struggle to invent loops, functions, or other higher-order structure.
- **Mechanic induction from examples**: in creative tools, the system can infer game mechanics from demonstrated behavior rather than explicit code.
- **Semantic interpretation of demonstrations**: in VR robotics, the system uses knowledge and physics to infer task meaning before generating code.
- **Path planning plus program synthesis**: high-level task structure is converted into executable robot behavior through planning and code generation.

## Relationship to motion, interaction, creativity, and program representation
In robotics, PbD is often paired with a compact motion representation, such as screw-theoretic descriptions of constrained movement. In that setting, the system extracts reusable motion abstractions from demonstrations, giving a coordinate-invariant description of behavior.

In the cobot programming setting, the representation shifts from motion geometry to executable code. In web UI synthesis, it shifts again toward event-driven state management and reactive control flow. In game development, it becomes a symbolic representation of mechanics and rules. In VR-based robotics, the representation must bridge observed human actions, common-sense knowledge, and executable robot control code. The same conceptual pattern remains: learn a compact representation of behavior that can be reused across instances.

PbD is therefore not just imitation; it is a way to discover reusable abstractions for repeated autonomous execution.

## Conceptual significance
PbD is important because it demonstrates how structured behavior can be acquired from examples and then composed into larger procedures. In that sense, it sits at the boundary between robotics, skill learning, UI prototyping, creative authoring, and symbolic procedure construction.

The newer VR robotics result broadens this boundary further. PbD is no longer only about demonstrating physical movement or interactive behavior; it can also mean demonstrating a task in a simulated world so that a knowledge-driven system can synthesize the implementation. That makes PbD relevant to both embodied systems and [[concepts/program-synthesis]] systems.

Across these settings, the core challenge is the same: learning a representation that is not just locally correct, but reusable, compositional, and capable of supporting generalization.

## Related concepts
- [[concepts/screw-theory]]
- [[concepts/laboratory-automation]]
- [[concepts/compositional-reasoning]]
- [[concepts/program-synthesis]]
- [[concepts/symbolic-reasoning]]
- [[concepts/abstraction]]
- [[concepts/llm-code-generation]]
- [[concepts/ui-synthesis]]
- [[concepts/reactive-programming]]
- [[concepts/llm-hybrid-systems]]
- [[concepts/common-sense-knowledge]]
- [[concepts/task-representation]]
- [[concepts/path-planning]]
- [[concepts/robot-programming]]
- [[summaries/solution-nanoparticle-synthesis-c03c6a13]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0383__towards-no-code-programming-of-cobots-experiments-with-code-synthesis-by-large-c]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0449__redemon-ui-reactive-synthesis-by-demonstration-for-web-ui]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0680__mechanic-maker-accessible-game-development-via-symbolic-learning-program-synthes]]
- [[summaries/program-synthesis-symbolic-reasoning-and-arc-style-problem-solving__0999__knowledge-driven-robot-program-synthesis-from-human-vr-demonstrations]]