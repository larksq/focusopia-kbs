---
sources: [summaries/world-models-physical-ai.md, summaries/real-time-autoregressive-policies.md, summaries/vladrivebench-cot-action.md, summaries/vessel-trajectory-llm-forecasting.md, summaries/skill-grounding-refactoring.md, summaries/omnigamearena-ue5-benchmark.md, summaries/ir-sim-skill-native-simulator.md, summaries/human-in-the-loop-behavior-cloning.md, summaries/blue-driving-vla.md, summaries/volo-orchestrator.md, summaries/drivereward-vision-language-reward.md, summaries/so-101-recovery-analysis.md, summaries/beyond-vla-world-models.md, summaries/fde-role-shift.md, summaries/clover-value-ranking.md, summaries/adaptive-counterfactual-vla.md, summaries/ai-agents-autonomy-and-verification-source-243ac352778.md, summaries/ai-agents-autonomy-and-verification-source-22c411d3f62.md, summaries/ai-agents-autonomy-and-verification-source-21c54d43fb4.md, summaries/ai-agents-autonomy-and-verification-source-1fe241c37b7.md, summaries/ai-agents-autonomy-and-verification-source-1fc82890ad2.md, summaries/ai-agents-autonomy-and-verification-source-1d9300e8dde.md, summaries/ai-agents-autonomy-and-verification-source-17cd37ec05a.md, summaries/ai-agents-autonomy-and-verification-source-1140bc66da4.md, summaries/ai-agents-autonomy-and-verification-source-0bfdb4329cf.md, summaries/ai-agents-autonomy-and-verification-source-0b9b0ef355d.md, summaries/ai-agents-autonomy-and-verification-source-0a6547f07b1.md, summaries/ai-agents-autonomy-and-verification-source-06a194dbead.md, summaries/ai-agents-autonomy-and-verification-source-04ac77375f2.md]
brief: Autonomy is the capacity to sense, decide, act, and adapt with limited human intervention.
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2242
focusopia_cluster_tags:
  - focusopia/cluster/look-ahead-2242
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/look-ahead-1617
  - focusopia/cluster/look-ahead-1946
  - focusopia/cluster/look-ahead-1976
  - focusopia/cluster/verification-2216
  - focusopia/cluster/look-ahead-2242
---

# Autonomy

Autonomy is the degree to which a system can sense, decide, act, and adapt with less direct human intervention. In AI, robotics, military systems, infrastructure stacks, and enterprise deployment, autonomy usually means a machine can carry out parts of a task on its own while still operating within human-defined goals, constraints, oversight, or operational boundaries.

Recent sources suggest that autonomy is shifting from a property of an individual model toward a property of the broader stack: open-weight deployment, inference infrastructure, training pipelines, feedback design, verification, orchestration, and organizational control. That shift is visible in business-facing explainers such as [[concepts/agentic-ai]] coverage, in robotics systems that learn from simulation and act in the physical world, in long-horizon agent training pipelines that emphasize verifiable trajectories, in work on authenticating AI agents in a world of deepfakes, and in enterprise AI roles like [[concepts/fde-role]] that place AI into real business workflows.

Autonomy is also increasingly being studied as a property of **reasoning behavior**. In driving VLAs, for example, [[summaries/adaptive-counterfactual-vla]] shows that a model can learn to decide when to think, when to act directly, and how to revise its own proposed action before execution. That places autonomy not only in the outer control loop, but inside the model's own self-reflective planning process.

## What autonomy means in practice

Autonomy is not all-or-nothing. Systems can be:

- **Assistive**: humans make the key decisions, and the system provides support
- **Semi-autonomous**: the system handles navigation, planning, execution, or coordination with periodic human approval
- **Highly autonomous**: the system performs most operational steps independently, with humans supervising at a distance

In real-world deployments, autonomy often emerges as a layered stack:

1. **Sensing** — collect data from cameras, radar, GPS, microphones, logs, or other inputs
2. **Interpretation** — classify objects, estimate state, infer intent, or detect threats and opportunities
3. **Decision-making** — choose an action based on objectives, constraints, and uncertainty
4. **Execution** — carry out the chosen action in the physical or digital world
5. **Feedback and adaptation** — update behavior as conditions change

This layered view applies both to software agents and embodied systems such as robots. It also applies to deployment stacks where model outputs are only one piece of a larger operating system. A system can have strong model capabilities but limited autonomy if it lacks reliable serving, oversight, or adaptation mechanisms.

The CF-VLA paper sharpens this point further: autonomy can include the ability to **reflect on the system's own proposed action**, detect when that plan is unsafe or suboptimal, and revise it before acting. In that sense, autonomy is not just independent execution; it is also self-correction.

## Why autonomy matters

Autonomy changes the balance between speed, scale, cost, control, and safety.

- **Speed**: autonomous systems can react faster than humans in high-tempo environments
- **Scale**: one operator can supervise many systems at once
- **Resilience**: systems can continue operating when communication links are degraded
- **Risk**: reduced human intervention can make failures harder to detect and correct
- **Accountability**: responsibility becomes harder to assign as decision chains lengthen

In robotics, autonomy can turn a brittle script into a more flexible operator. In military systems, it can compress decision loops and enable distributed action. In software agents, it allows a system to plan and execute across multiple steps without constant prompting. In infrastructure-heavy AI systems, autonomy also depends on who controls inference, deployment, and supply chains. In enterprise AI, autonomy also depends on whether a company has the right people to connect AI to business processes, knowledge, and accountability; that is the role space emerging around [[concepts/fde-role]].

In driving VLAs, autonomy also becomes a question of **when the model should think**. CF-VLA shows that always-on reasoning is not necessary; instead, the model can allocate counterfactual reasoning only to hard or risky situations, preserving compute on easy scenes while improving safety where it matters most.

## Autonomy in AI agents

In agentic AI, autonomy refers to how much a system can plan, persist, and act across multiple steps without constant prompting. This matters because agent behavior is not just about producing one correct action, but about completing an extended sequence of actions while staying aligned with the intended goal.

A useful distinction in long-horizon agent systems is **completion** versus **optimality**.

- **Completion** means the agent reaches the intended terminal horizon or finishes the task instead of stopping early or being interrupted by an implicit constraint.
- **Optimality** means the agent matches a dynamic-programming or other reference benchmark once completion is achieved.

This distinction is important because the two failure modes are orthogonal: an agent may complete a task but still perform poorly, or it may appear locally attractive while failing to reach the end at all. Autonomy therefore needs to be evaluated not only by whether the system acts independently, but by whether it can both **persist to the goal** and **choose good actions along the way**.

### Autonomy, feedback, and planning

A source cluster on [[concepts/ai-agents-autonomy-and-verification]] adds another dimension to this picture. It points toward a field where agentic systems are increasingly explained in terms of autonomy plus verification rather than autonomy alone. That framing matters because it connects autonomy directly to [[concepts/agentic-ai]], not just robotics or defense.

The broader lesson is that autonomy in agentic systems is not simply “more action with less prompting.” It is also about how planning emerges, how feedback shapes trajectories, how identity and trust are established for autonomous digital entities, and how those trajectories can be verified.

Key takeaways from that source cluster include:

- explicit planning is useful only when feedback is aligned
- effective planning comes from structured multi-feedback interactions
- high-level plans from stronger reasoning models can partially transfer to weaker ones
- iterative self-evolution makes naive ablations unreliable because trajectory drift confounds interpretation
- AI agents need multi-layer authentication when deepfakes and impersonation can undermine trust
- autonomy and verification are increasingly inseparable in operational agent systems

In other words, autonomy in agentic systems is not simply a matter of independence. It is a matter of how stable, attributable, and transferable the planning process is, and whether the system can be trusted to act as the entity it claims to be.

## Autonomy and self-reflective control

CF-VLA provides a concrete example of autonomy becoming more internal and more selective. The model uses **time-segmented meta-actions** as an intermediate representation, then performs **counterfactual reasoning** over those predicted meta-actions to ask whether the current plan is safe or appropriate. If not, it edits the plan before producing the final trajectory.

This matters conceptually because it shows that autonomy can include:

- internal **plan inspection**
- internal **plan revision**
- dynamic **thinking control**
- selective use of expensive reasoning only when needed

That is a richer view than the usual “agent acts without supervision” framing. Here, autonomy includes an ability to **govern its own thinking budget** and **correct its own behavior** in response to scene difficulty.

### What CF-VLA contributes to the autonomy concept

The CF-VLA paper adds three especially relevant ideas:

1. **Action-language alignment** — meta-actions give the model a language-space handle on its own behavior.
2. **Self-reflective counterfactual reasoning** — the model can critique the consequences of its own predicted plan.
3. **Adaptive reasoning** — the model learns to think more on hard scenes and less on easy ones.

This suggests a more advanced notion of autonomy: not just acting independently, but **selectively self-monitoring and self-correcting**.

## Autonomy and agent-native training

Autonomy is not only a deployment-time property. It can also be built into the training pipeline itself.

The source [[summaries/ai-agents-autonomy-and-verification-source-0b9b0ef355d]] describes the MiniMax-M2 series as a Mixture-of-Experts family built for **agentic deployment**. It combines three elements:

- **Agent-driven data pipelines** that generate large-scale, verifiable trajectories for agentic coding and cowork tasks
- **Forge**, an agent-native RL system designed for long-horizon trajectories
- An early **self-evolution** step in M2.7, where the model autonomously debugs training runs and modifies its own scaffold

This is significant because it shows autonomy expanding from task execution into the training process itself. The system is not only capable of acting with less human intervention at inference time; it is also being optimized through trajectories that are themselves executable and verifiable.

### What makes this notable

- **Verifiable trajectories** connect autonomy to [[concepts/verification]] by grounding behavior in executable workspaces and artifact-aligned rewards.
- **Windowed-FIFO scheduling** and **prefix-tree merging** show that scaling autonomy requires infrastructure for long-horizon learning, not just bigger models.
- **Training-inference-agent decoupling** suggests that autonomous systems may need modular boundaries so that different classes of agents, including white-box and black-box agents, can be supported cleanly.
- **Self-debugging** hints at a transition from autonomy as task execution to autonomy as system maintenance and improvement.
- **Self-evolution** makes autonomy partly recursive: the system is improving the mechanisms that make future action more autonomous.

The M2 series therefore treats autonomy as an end-to-end property of the stack: data collection, reinforcement learning, inference optimization, and model iteration all contribute to how independently the system can operate.

## Autonomy in robotics: simulation, control, and real-world action

Embodied autonomy is the ability of a robot to act in the physical world using perception and reasoning rather than fixed teleoperation or rigid scripts. A recent IEEE Spectrum robotics roundup, [[summaries/ai-agents-autonomy-and-verification-source-22c411d3f62]], illustrates this with Digit learning to deadlift a 65-pound object.

That example is important because it shows autonomy as more than navigation or manipulation in isolation. The robot must coordinate its whole body, account for load distribution, adjust grip forces, and manage changes in center of mass. By including the target object in simulation during training, the policy can learn a control strategy that transfers to the real world as a dynamically balanced lift.

This makes the case for several related concepts:

- [[concepts/simulation-to-real-transfer]] — policies learned in simulation must still work on hardware
- [[concepts/whole-body-control]] — lifting heavy loads requires coordinated movement across the entire body
- [[concepts/robot-autonomy]] — the system can execute physically meaningful tasks with limited direct control

The same source also highlights swarm robotics and soft actuation:

- Harvard researchers built antlike robots that can collectively excavate and construct structures without central control, showing [[concepts/emergent-behavior-in-robot-swarms]]
- Michigan Robotics demonstrated a microcombustion actuator that is both soft and explosive, reminding us that autonomy depends not only on software decisions but on the physical capabilities of the machine itself

This robotics source reinforces a key point: autonomy in embodied systems depends on the whole stack, from simulator assumptions to actuator resilience.

## Autonomy and open-weight infrastructure

The source [[summaries/ai-agents-autonomy-and-verification-source-17cd37ec05a]] reframes autonomy at a market and infrastructure level. Its title — *The End of the Foundation Model Era: Open-Weight Models, Sovereign AI, and Inference as Infrastructure* — points to a major shift in where autonomy is actually located.

Its core implications are:

- **Open-weight models** reduce dependency on a small number of closed model vendors
- **Sovereign AI** emphasizes local control over model deployment, data, and operational dependencies
- **Inference as infrastructure** treats serving, routing, and runtime control as strategic assets rather than commodity plumbing

For autonomy, this matters because a system is only as independent as the infrastructure that can host, update, and operate it. A model may appear capable, but if its inference stack is externally controlled, the system's autonomy is bounded by vendor decisions, supply-chain risks, and policy constraints.

This source also suggests that the economics of AI are changing: the value of autonomy may move away from pretraining alone and toward deployment control, operational resilience, and sovereign infrastructure. That broadens autonomy beyond agent behavior and into institutional power.

### Autonomy as infrastructure control

From this perspective, autonomy includes:

- the ability to run models in controlled environments
- the ability to choose serving policies and runtime constraints
- the ability to maintain continuity when vendors change terms or availability
- the ability to integrate inference into broader organizational or governmental systems
- the ability to authenticate autonomous digital entities before they are allowed to act

This aligns autonomy with [[concepts/vendor-lock-in]], [[concepts/sovereignty]], [[concepts/supply-chain]], [[concepts/economics]], and [[concepts/digital-identity]].

## Autonomy in enterprise deployment and the FDE shift

The source [[summaries/fde-role-shift]] adds an important enterprise dimension to autonomy. It argues that enterprise AI is not just about a better model, but about a new role — the **FDE (Forward-Deployed Engineer)** — that places AI into the business, connects it to systems, and ensures it delivers results.

This changes the meaning of autonomy in practice.

### What FDE reveals about autonomy

The episode frames AI as **labor** that must be deployed into companies, not just as software that users click through. That means autonomy is not merely a model-level property; it is a property of the whole business stack:

- business process integration
- knowledge governance
- system connection
- feedback loops for improvement
- accountability for outcomes

In this view, an enterprise system becomes more autonomous only when someone can bridge the gap between model capability and operational reality. The FDE functions as a kind of operational translator, much like a hybrid between consulting, implementation, and workforce design.

### Why this matters for autonomy

The FDE discussion reinforces several broader points in this concept:

- **The last mile is the hard part.** Even strong models fail if they are not embedded into workflows.
- **Autonomy depends on organizational redesign.** If incentives, roles, and management structures do not change, AI cannot act independently in a meaningful way.
- **The system includes humans.** Enterprise autonomy is distributed across model, infrastructure, process, and specialized human roles like FDE.
- **Delivery is part of autonomy.** A system that cannot be operationalized is not truly autonomous in business terms, even if its model can reason well.

The episode also suggests that FDE-like work is scarce, hard to train, and potentially high-value. That implies a future where autonomy is paired with a new human role: people who make autonomous systems usable, governable, and outcome-producing inside real organizations.

## Autonomy in workplace automation

Autonomy also changes organizations, not just machines. A news item in [[summaries/ai-agents-autonomy-and-verification-source-0bfdb4329cf]] links a major ClickUp layoff to the future of work. Even with only metadata available, the framing is useful: mass restructuring at a software company can be read as part of a broader shift in how organizations think about headcount, productivity, and automation.

For autonomy, the relevance is organizational as well as technical. As companies adopt more autonomous systems, they may also redesign roles around:

- fewer direct operators and more supervisors
- more asynchronous coordination across humans and agents
- greater dependence on tool-mediated workflows
- stronger expectations that software can execute complete work streams

This makes autonomy a labor question as much as a systems question. The more independent the system becomes, the more the surrounding organization must adapt its verification, oversight, and management practices.

## Autonomy in military systems

The source document [[summaries/ai-agents-autonomy-and-verification-source-04ac77375f2]] presents autonomy through the lens of drone warfare in Ukraine. It describes a future in which drones may no longer be simple remote-controlled devices, but instead part of layered machine systems that include:

- **Autonomous drones** that guide themselves toward a target
- **Counter-autonomous systems** that defend against incoming drones
- **AI agents** that coordinate these systems under human command
- **Autonomous carriers** such as submarines or other platforms that deploy drone swarms

The article argues that battlefield innovation in Ukraine is accelerating the move from manually piloted drones to drones with embedded autonomy modules, such as optics- and AI-based guidance systems. This suggests that autonomy is becoming a practical military capability rather than a future aspiration.

In military settings, autonomy is attractive because it can:

- reduce dependence on scarce human operators
- maintain function under jamming or communication loss
- enable large-scale distributed attacks or defenses
- support low-cost systems that can be deployed in large numbers

But military autonomy also raises serious concerns:

- **Escalation** — faster machine responses may compress human decision time
- **Unpredictability** — complex environments can produce unexpected behaviors
- **Verification burden** — operators need confidence the system will behave safely and correctly
- **Ethical risk** — lethal decisions become more detached from human judgment

## Autonomy and cumulative-damage decision problems

The completion-versus-optimality paper [[summaries/ai-agents-autonomy-and-verification-source-06a194dbead]] broadens the concept of autonomy by showing how long-horizon decision problems can produce misleadingly successful-looking behavior. In the paper's environments — a bricklayer career and an NBA power-forward career — locally attractive decisions can accumulate damage over time, producing a gap between apparent progress and true long-run quality.

This is relevant to autonomy because autonomous agents are often judged on visible progress, but real autonomy requires that decisions remain sound over the full horizon. A system may look autonomous if it keeps moving, yet still fail if it accumulates damage or locks into a bad trajectory early.

## Relationship to verification

Autonomy increases the need for [[concepts/verification]]. The more a system acts independently, the more important it becomes to test, audit, authenticate, and validate:

- what inputs it relies on
- what actions it may take
- how it behaves under edge cases
- whether it can be trusted under adversarial conditions
- whether it can **complete** long-horizon tasks without collapse
- whether it remains **optimal enough** after completion, rather than merely appearing successful
- whether embodied systems can reliably interpret the environment before acting
- whether agent-native training pipelines produce trajectories that are actually executable and auditable
- whether self-modifying or self-debugging behavior remains bounded by oversight
- whether feedback signals are actually aligned with the intended plan formation process
- whether inference infrastructure preserves control, continuity, and sovereignty
- whether autonomous digital entities can be authenticated in the presence of deepfakes and impersonation
- whether models can safely revise their own intentions before execution, as in [[summaries/adaptive-counterfactual-vla]]
- whether enterprise AI deployments have the human and organizational role structure needed to turn model capability into accountable action, as in [[summaries/fde-role-shift]]

This is especially important when autonomy is combined with [[concepts/ai-agents]], because agentic systems may plan, adapt, and chain actions across multiple steps. It is also crucial for embodied robotics, where a model's reasoning must be checked against physical consequences in the real world. And it matters at the infrastructure layer, where autonomy may be undermined if deployment and inference are controlled by external vendors.

## Related concepts

- [[concepts/ai-agents]] — systems that take goal-directed actions
- [[concepts/agentic-ai]] — AI framed around goal-directed, tool-using behavior
- [[concepts/verification]] — methods for checking that autonomous systems behave as intended
- [[concepts/digital-identity]] — identity in machine and digital environments
- [[concepts/authentication]] — proving that an entity is genuine
- [[concepts/computer-security]] — protecting systems from unauthorized access and manipulation
- [[concepts/identity-theft]] — impersonation and stolen identity risks
- [[concepts/orchestration]] — coordination of tools, agents, and workflows
- [[concepts/dual-use-ai]] — technologies that can serve civilian or military purposes
- [[concepts/drone-warfare]] — operational use of autonomous and semi-autonomous drones
- [[concepts/agentic-deployment]] — deploying models as task-performing agents
- [[concepts/agentic-training]] — training systems on multi-step agent trajectories
- [[concepts/self-evolution]] — systems that modify or improve themselves over time
- [[concepts/mixture-of-experts]] — model architecture that activates only part of the network per token
- [[concepts/future-of-work]] — how automation and agents reshape labor and organizations
- [[concepts/workplace-automation]] — using software and AI to reduce manual coordination and execution
- [[concepts/feedback-loops]] — repeated feedback cycles that shape system behavior over time
- [[concepts/planning]] — choosing actions across a sequence of steps toward a goal
- [[concepts/inference]] — model serving and runtime execution of AI systems
- [[concepts/sovereignty]] — local control over AI systems, data, and infrastructure
- [[concepts/vendor-lock-in]] — dependence on a specific provider or platform
- [[concepts/supply-chain]] — dependencies that determine system availability and control
- [[concepts/economics]] — incentives and cost structures that shape AI adoption
- [[concepts/simulation-to-real-transfer]] — training in simulation and deploying in the physical world
- [[concepts/whole-body-control]] — coordinated control across a robot's full body
- [[concepts/emergent-behavior-in-robot-swarms]] — collective behavior arising from many simple robots
- [[concepts/counterfactual-reasoning]] — reasoning about alternative actions and their consequences
- [[concepts/self-reflection]] — systems evaluating and revising their own decisions
- [[concepts/action-language-alignment]] — linking action representations to language-based reasoning
- [[concepts/adaptive-reasoning]] — deciding when a system should think step by step
- [[concepts/fde-role]] — enterprise AI deployment work that bridges AI capability and business outcomes
- [[summaries/ai-agents-autonomy-and-verification-source-1d9300e8dde]] — MIT Sloan explainer on agentic AI
- [[summaries/ai-agents-autonomy-and-verification-source-1140bc66da4]] — source document on feedback-to-plan attribution in self-evolving LLM agents
- [[summaries/ai-agents-autonomy-and-verification-source-04ac77375f2]] — source document discussing drone autonomy in Ukraine
- [[summaries/ai-agents-autonomy-and-verification-source-06a194dbead]] — source document on completion vs optimality in long-horizon policy gradients
- [[summaries/ai-agents-autonomy-and-verification-source-0a6547f07b1]] — source document on Spot, embodied reasoning, and industrial inspection
- [[summaries/ai-agents-autonomy-and-verification-source-0b9b0ef355d]] — source document on MiniMax-M2, agent-native RL, and self-debugging
- [[summaries/ai-agents-autonomy-and-verification-source-0bfdb4329cf]] — source document on ClickUp layoffs and the future of work
- [[summaries/ai-agents-autonomy-and-verification-source-17cd37ec05a]] — source document on open-weight models, sovereign AI, and inference infrastructure
- [[summaries/ai-agents-autonomy-and-verification-source-22c411d3f62]] — IEEE Spectrum robotics roundup featuring Digit's deadlift policy
- [[summaries/ai-agents-autonomy-and-verification-source-243ac352778]] — source document on authenticating AI agents against deepfakes
- [[summaries/adaptive-counterfactual-vla]] — CF-VLA's self-reflective counterfactual reasoning for autonomous driving
- [[summaries/fde-role-shift]] — discussion of FDE as a new enterprise AI deployment role

## Core takeaway

Autonomy shifts responsibility from direct human control to system design, infrastructure control, trust establishment, oversight, and verification. As the source documents show, that shift is reshaping long-horizon agent behavior, feedback-conditioned planning, agent authentication, training pipelines, embodied robotics, military systems, organizational work, enterprise deployment roles, and even the economics of inference itself. Autonomous systems must not only act on their own, but also complete tasks reliably, avoid accumulating hidden failure over time, support verifiable trajectories, remain authentic and governable, and operate within the infrastructure and organization that runs them.

The CF-VLA result adds a more precise lesson: autonomy can also mean a system's ability to **reflect on its own proposed action, revise unsafe intent, and selectively decide when to think**. The FDE discussion adds a complementary lesson: in enterprise settings, autonomy only becomes real when a human role exists to integrate AI into business processes, knowledge, systems, and accountability. In that sense, autonomy is not just independence from humans; it is increasingly a learned capability for self-governed action under uncertainty and a distributed capability across the broader stack that makes action possible.

See also: [[summaries/ai-agents-autonomy-and-verification-source-1fc82890ad2]]

See also: [[summaries/ai-agents-autonomy-and-verification-source-1fe241c37b7]]

See also: [[summaries/ai-agents-autonomy-and-verification-source-21c54d43fb4]]

See also: [[summaries/clover-value-ranking]]

See also: [[summaries/beyond-vla-world-models]]

See also: [[summaries/so-101-recovery-analysis]]

See also: [[summaries/drivereward-vision-language-reward]]

See also: [[summaries/volo-orchestrator]]

See also: [[summaries/blue-driving-vla]]

See also: [[summaries/human-in-the-loop-behavior-cloning]]

See also: [[summaries/ir-sim-skill-native-simulator]]

See also: [[summaries/omnigamearena-ue5-benchmark]]

See also: [[summaries/skill-grounding-refactoring]]

See also: [[summaries/vessel-trajectory-llm-forecasting]]

See also: [[summaries/vladrivebench-cot-action]]

See also: [[summaries/real-time-autoregressive-policies]]

See also: [[summaries/world-models-physical-ai]]