---
sources: [summaries/weaver-world-model.md, summaries/foresight-navigation-clue-reasoning.md, summaries/real-time-autoregressive-policies.md, summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation.md, summaries/2604-14768-cotevol-self-evolving-chain-of-thoughts-for-data-synthesis-in-mathematical-reaso.md, summaries/2604-12229-hintmr-eliciting-stronger-mathematical-reasoning-in-small-language-models.md]
brief: Controlling how much inference compute a system spends, per task or step
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-15-2249
focusopia_cluster_tags:
  - focusopia/cluster/verifiable-rewards-2249
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/verifiable-rewards-2249
---

# Test-Time Compute Control

Test-time compute control refers to methods that decide how much computation, structure, or auxiliary reasoning a model should use during inference. The goal is to spend extra inference effort where it improves answer quality, reliability, planning quality, or reaction speed, while avoiding unnecessary latency, token cost, and serving complexity.

This concept includes both methods that **add** inference-time reasoning, such as search, critique, hints, recurrence, or refinement, and methods that **reduce** inference-time reasoning cost by compressing or precomputing reasoning into more efficient forms. It is closely related to [[concepts/reasoning-efficiency]], [[concepts/chain-of-thought-reasoning]], [[concepts/chain-of-thought-compression]], and [[concepts/latent-reasoning]]. It also connects to real-time policy execution in embodied systems, including [[concepts/real-time-execution]] and [[concepts/autoregressive-policies]]. More broadly, it spans systems that trade off extra deliberation against bounded latency in settings like [[concepts/world-models]], [[concepts/robotics-deployment]], and [[concepts/physical-general-intelligence]].

## Core Idea

A model can often produce better answers when inference is organized more carefully than simple one-shot decoding. Test-time compute control includes techniques such as:

- generating multiple reasoning paths,
- decomposing a problem into steps,
- using external verifiers or critics,
- applying iterative refinement,
- controlling reasoning depth dynamically,
- invoking auxiliary models or tools,
- deciding when to stop, continue, revise, or request guidance,
- selectively revising uncertain reasoning steps,
- replacing explicit reasoning traces with compact latent or abstract tokens,
- discarding training-time auxiliary decoders to reduce deployment latency,
- bounding rollout latency so action generation can stay real-time,
- using multi-view world models to estimate future latent states and rewards quickly.

The central tradeoff is between **accuracy** and **efficiency**. More inference computation can improve reasoning or planning, but it increases latency, serving cost, energy use, and system complexity. Effective systems control this compute rather than applying it uniformly to every problem or every reasoning step.

## Forms of Control

Test-time compute can be controlled at several levels:

- **Problem level:** allocate more attempts, longer reasoning, stronger models, or tools to harder problems.
- **Trajectory level:** search across multiple candidate reasoning paths and select or refine the best one.
- **Step level:** identify uncertain or weak intermediate steps and repair only those parts.
- **Model-collaboration level:** invoke a helper model, verifier, critic, or hint generator only when useful.
- **Stopping level:** decide when additional reasoning is unlikely to improve the answer.
- **Representation level:** choose whether reasoning should be explicit text, latent state, discrete abstract tokens, recurrence, or structured memory.
- **Deployment level:** move expensive reasoning supervision to training time so inference can remain fast.
- **Latency-bounded control:** enforce strict runtime limits while still allowing multiple candidate trajectories when budget permits.
- **World-model level:** control how much prediction and simulation to use before taking an action, especially in robotics and planning.

This makes the concept broader than any single reasoning technique. Textual chain-of-thought, latent reasoning, recurrent deliberation, verifier-guided search, and learned simulators are all possible mechanisms, but test-time compute control is the decision problem governing when and how those mechanisms are used.

## Additive vs. Compressive Compute Control

Test-time compute control can be divided into two broad patterns:

### Additive Control

Additive methods increase inference-time computation when doing so is useful. Examples include:

- multi-sample reasoning,
- tree or graph search over reasoning paths,
- verifier-guided selection,
- critic-based revision,
- hint-based collaboration,
- recurrent or iterative refinement,
- tool use,
- multi-trajectory decoding under a strict latency budget,
- multi-view world-model rollouts for planning or policy evaluation.

These methods are useful when harder problems benefit from extra deliberation, but they require mechanisms for deciding when extra compute is worth the cost.

### Compressive Control

Compressive methods reduce or hide inference-time reasoning cost while trying to preserve reasoning quality. Examples include:

- compressing chain-of-thought into shorter traces,
- using latent reasoning states instead of explicit text,
- training auxiliary decoders that are removed at inference,
- using discrete abstract tokens as compact reasoning carriers,
- performing one-step latent prefill rather than sequential reasoning generation,
- adjusting the tokenization horizon so autoregressive rollout stays within real-time bounds,
- learning world-model latents that support downstream policy evaluation and planning with less simulation cost.

OneVL is an example of this compressive pattern. It does not primarily ask how much longer the model should think at inference; instead, it asks how to train a model so that expensive reasoning-like information can be represented compactly and used quickly.

## Role in HintMR

In [[summaries/2604-12229-hintmr-eliciting-stronger-mathematical-reasoning-in-small-language-models]], HintMR uses a two-model inference process to improve mathematical reasoning in small language models. A solver model generates step-by-step reasoning, while a separate hint-generating small language model provides context-aware guidance based on the problem and accumulated reasoning history.

This is a form of test-time compute control because HintMR does not simply rely on a larger solver model. Instead, it adds structured inference-time assistance:

- reasoning is decomposed into sequential steps,
- a hint model is invoked during the solving process,
- hints are conditioned on the evolving reasoning trace,
- guidance is provided without revealing the full solution,
- additional computation is used to reduce error propagation.

The method shows how small models can gain stronger reasoning ability through controlled inference-time collaboration rather than brute-force parameter scaling.

## Relation to CoTEvol

[[summaries/2604-14768-cotevol-self-evolving-chain-of-thoughts-for-data-synthesis-in-mathematical-reaso]] is primarily a data-synthesis method rather than an inference-time method, but it is still relevant to test-time compute control because it uses uncertainty-guided local mutation over reasoning steps.

CoTEvol treats chain-of-thought trajectories as a population that can be evolved through:

- global crossover across complete reasoning trajectories,
- local mutation of uncertain reasoning steps,
- lightweight task-aware fitness scoring,
- selection for correctness and diversity.

The step-level mutation mechanism resembles test-time compute control in spirit: computation is concentrated on weak or uncertain parts of a reasoning trace instead of regenerating or expanding everything uniformly. This connects CoTEvol to [[concepts/reasoning-trajectory-search]] and [[concepts/evolutionary-data-synthesis]], while preserving the distinction that CoTEvol uses this control mainly to synthesize better training data.

## Role in OneVL

[[summaries/2604-18486-onevl-one-step-latent-reasoning-and-planning-with-vision-language-explanation]] adds an important latency-focused variant of test-time compute control. OneVL targets vision-language-action reasoning for autonomous driving, where long textual chain-of-thought is costly because driving systems require low-latency planning.

Instead of generating verbose reasoning during inference, OneVL trains compact latent tokens using multiple supervision signals:

- a language decoder reconstructs textual chain-of-thought,
- a visual world-model decoder predicts future-frame tokens,
- trajectory objectives align the latent representation with planning behavior.

At inference time, the auxiliary decoders are discarded. The latent tokens are prefilled in one parallel pass, allowing the system to approach answer-only latency while retaining reasoning- and planning-relevant representations.

This makes OneVL a different kind of test-time compute control from methods that add search or recurrence. Rather than spending more compute at inference, OneVL shifts much of the reasoning supervision into training and compresses the inference-time reasoning process into one step. It connects test-time compute control to [[concepts/chain-of-thought-compression]], [[concepts/latent-reasoning]], [[concepts/multimodal-reasoning]], [[concepts/vision-language-action-models]], [[concepts/world-models]], and [[concepts/autonomous-driving-planning]].

## Role in Real-Time Autoregressive Policies

[[summaries/real-time-autoregressive-policies]] shows that test-time compute control also matters for action generation in robotics and embodied AI. The paper argues that autoregressive policies, which are usually thought of as slower than diffusion-style policies, can still support real-time execution if the inference process is explicitly controlled.

The key mechanisms are:

- **adjusting the tokenization horizon** to shape rollout speed,
- **using constrained decoding** to guarantee strict latency bounds,
- **enabling multi-trajectory decoding** within the available compute budget,
- **preserving smooth action trajectories** while retaining fast reactivity.

This is a clear example of latency-bounded test-time compute control. Instead of asking the policy to think longer, the system allocates and constrains compute so that the autoregressive rollout remains both responsive and high quality. The paper reports that this approach can outperform an equivalent flow-matching policy while also improving task completion speed under synchronous baselines.

This broadens the concept beyond reasoning accuracy alone. In embodied systems, the inference-time decision is not only how much to reason, but how to keep action generation within a real-time control loop. That ties test-time compute control directly to [[concepts/real-time-execution]], [[concepts/robotics-deployment]], and [[concepts/vision-language-action-models]].

## Role in Foresight Navigation

[[summaries/foresight-navigation-clue-reasoning]] shows another important embodiment of test-time compute control: iterative clue reasoning for open-world navigation. Foresight uses a finetuned VLM to alternate between proposing image-space motion plans and critiquing them using the instruction and visual context. Later plans are conditioned on earlier critiques, so the model can refine its motion before execution.

This is test-time compute control in a planning setting because the system:

- spends inference compute on evaluating which environmental cues matter,
- revises plans before committing to motion,
- adapts to open-set, instruction-relevant clues such as ramps, signs, and detours,
- uses human-feedback-trained rewards to align critiques with useful behavior,
- improves success while reducing interventions.

Foresight is especially interesting because it shows that compute control is not only about longer reasoning chains in text. It can also mean iterative visual critique and plan refinement inside a navigation loop. This connects the concept to [[concepts/open-world-navigation]], [[concepts/multimodal-reasoning]], [[concepts/vision-language-models]], and [[concepts/physical-general-intelligence]].

## Role in WEAVER World Modeling

[[summaries/weaver-world-model]] adds a robotics-world-model perspective on test-time compute control. WEAVER is a multi-view world model trained to predict future latents and reward values with a flow-matching loss, and it is designed to satisfy three desiderata at once: **fidelity**, **consistency**, and **efficiency**.

This matters for test-time compute control because a world model is itself a way of controlling inference-time computation in embodied systems. Instead of relying only on brute-force search or long explicit reasoning, the agent can allocate compute to simulated rollouts that are:

- **fast enough** for downstream use,
- **coherent over long horizons**,
- **correlated with reality**,
- useful for policy evaluation, policy improvement, and test-time planning.

WEAVER reports strong hardware results, including a **ρ = 0.870** correlation between simulated evaluation and real-world success, **38%** real-world success improvement on top of the π0.5 foundation model, and **14%** improvement for test-time planning with a **5–10× speedup** over prior world models. It also improves performance in out-of-distribution scenarios.

In this framing, test-time compute control is not only about choosing whether to think more. It is also about choosing whether to spend compute on a better internal simulator, how much simulation to run, and how to make that simulation efficient enough to support real-time or near-real-time embodied decision-making. WEAVER therefore connects this concept to [[concepts/world-models]], [[concepts/simulation-based-robotics]], [[concepts/simulation-based-policy-evaluation]], and [[concepts/robotic-manipulation]].

## Distinctions from Related Reasoning-Efficiency Methods

Test-time compute control overlaps with several reasoning-efficiency approaches, but it is not identical to them:

- **Textual chain-of-thought reasoning:** uses explicit natural-language intermediate steps, as in [[concepts/chain-of-thought-reasoning]].
- **Chain-of-thought compression:** reduces or abstracts reasoning traces to save tokens or improve efficiency, as in [[concepts/chain-of-thought-compression]].
- **Latent reasoning:** performs reasoning in hidden states, embedding space, or compact latent tokens rather than explicit text, as in [[concepts/latent-reasoning]].
- **Discrete latent reasoning tokens:** use token-like latent carriers that can be computed in parallel, as in OneVL.
- **Recurrent reasoning:** repeatedly applies computation through loops or recurrence, as in [[concepts/recurrent-reasoning]].
- **Working-memory methods:** maintain structured intermediate state across reasoning steps, as in [[concepts/working-memory-in-language-models]].
- **World-model-based planning:** uses future prediction or environment modeling to support action selection, as in [[concepts/world-models]] and [[concepts/autonomous-driving-planning]].
- **Real-time autoregressive control:** constrains decoding and tokenization to keep rollout latency bounded, as in [[summaries/real-time-autoregressive-policies]].
- **Iterative visual critique for navigation:** refines tentative plans using scene-specific cues, as in [[summaries/foresight-navigation-clue-reasoning]].

Test-time compute control is the broader decision problem: when should the system spend more computation, where should it spend it, when should it compress it, and when should it stop?

## Why It Matters

Test-time compute control is important for building practical reasoning systems because it allows developers to balance:

- **reasoning accuracy**,
- **latency**,
- **model size**,
- **energy and serving cost**,
- **interpretability of intermediate reasoning**,
- **robustness against early-step mistakes**,
- **scalability of reasoning supervision and evaluation**,
- **real-time constraints in embodied systems**.

For mathematical reasoning, this is especially relevant because early errors can cascade through a solution. Controlled test-time guidance, trajectory search, or targeted step repair can help a model recover before committing to an incorrect final answer.

For autonomous driving, robotics, and other embodied domains, latency can be as important as accuracy. OneVL shows that test-time compute control can mean compressing reasoning into one-step latent representations rather than generating explicit chain-of-thought. Real-Time Autoregressive Policies shows that it can also mean constraining autoregressive decoding so action generation remains inside a hard latency budget. Foresight shows a complementary pattern: spend inference compute on iterative visual critique and motion refinement so the agent can identify the clues that matter before acting. WEAVER adds another complementary pattern: use an efficient multi-view world model to simulate future dynamics, evaluate policies, and plan with enough fidelity and consistency to be useful under practical compute budgets. Together these broaden the concept from “how can a model think longer?” to “how can a system allocate, compress, simulate, and bound inference-time reasoning compute while preserving task performance?”

## Related Concepts

- [[concepts/mathematical-reasoning]]
- [[concepts/small-language-models]]
- [[concepts/chain-of-thought-reasoning]]
- [[concepts/chain-of-thought-compression]]
- [[concepts/reasoning-efficiency]]
- [[concepts/recurrent-reasoning]]
- [[concepts/working-memory-in-language-models]]
- [[concepts/latent-reasoning]]
- [[concepts/reasoning-trajectory-search]]
- [[concepts/evolutionary-data-synthesis]]
- [[concepts/multimodal-reasoning]]
- [[concepts/vision-language-models]]
- [[concepts/vision-language-action-models]]
- [[concepts/world-models]]
- [[concepts/autonomous-driving-planning]]
- [[concepts/open-world-navigation]]
- [[concepts/physical-general-intelligence]]
- [[concepts/real-time-execution]]
- [[concepts/robotics-deployment]]
- [[concepts/autoregressive-policies]]
- [[concepts/simulation-based-robotics]]
- [[concepts/simulation-based-policy-evaluation]]
- [[concepts/robotic-manipulation]]