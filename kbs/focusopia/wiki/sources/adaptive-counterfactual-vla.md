---
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-05-29-1885
focusopia_cluster_tags:
  - focusopia/cluster/adaptive-counterfactual-vla-1885
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/adaptive-counterfactual-vla-1885
---

# Adaptive Counterfactual VLA

## OpenKB Source Metadata
```json
{
  "source_note_id": "source-49b8c0880a1d",
  "source_nickname": "Adaptive Counterfactual VLA",
  "source_nickname_protocol": "focusopia/source-note-nickname/v1",
  "topic_slug": "robot-vla-simulations-and-physical-general-intelligence",
  "topic_title": "Robots, VLA, simulations, and physical general intelligence",
  "report_date": "2026-05-29",
  "phase": "monitor",
  "generated_at": "2026-05-29T03:17:08.301Z",
  "batch_id": "manual-2026-05-29-124d083778b7",
  "batch_content_hash": "",
  "batch_summary": "Manual source intake for Robots, VLA, simulations, and physical general intelligence: Counterfactual VLA: Self-Reflective Vision-Language-Action Model with Adaptive Reasoning.",
  "batch_warnings": [],
  "source_index": 1,
  "source_count": 1,
  "title": "Counterfactual VLA: Self-Reflective Vision-Language-Action Model with Adaptive Reasoning",
  "url": "https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_Counterfactual_VLA_Self-Reflective_Vision-Language-Action_Model_with_Adaptive_Reasoning_CVPR_2026_paper.pdf",
  "canonical_url": "https://openaccess.thecvf.com/content/CVPR2026/papers/Peng_Counterfactual_VLA_Self-Reflective_Vision-Language-Action_Model_with_Adaptive_Reasoning_CVPR_2026_paper.pdf",
  "source_family": "WEB",
  "source_provider": "manual-source",
  "source_query": "Robots, VLA, simulations, and physical general intelligence",
  "source_parser_type": "manual-long-text",
  "author": "Zhenghao Peng, Wenhao Ding, Yurong You, Yuxiao Chen, Wenjie Luo, Thomas Tian, Yulong Cao, Apoorva Sharma, Danfei Xu, Boris Ivanovic, Boyi Li, Yan Wang, Marco Pavone",
  "site_name": "CVF Open Access",
  "published_at": "2026-05-16",
  "updated_at": "",
  "observed_at": "2026-05-29T03:17:08.301Z",
  "local_comparison": null,
  "popularity": null
}
```

## Excerpt
--- Page 1 ---

Counterfactual VLA: Self-Reflective Vision-Language-Action Model
with Adaptive Reasoning
Zhenghao Peng1,2* Wenhao Ding1 Yurong You1 Yuxiao Chen1 Wenjie Luo1
Thomas Tian1 Yulong Cao1 Apoorva Sharma1 Danfei Xu1 Boris Ivanovic1
Boyi Li1 Yan Wang1† Marco Pavone1,3†
1NVIDIA 2UCLA 3Stanford University
Abstrac

## Metadata Text
Manual source: Counterfactual VLA: Self-Reflective Vision-Language-Action Model with Adaptive Reasoning
Topic: Robots, VLA, simulations, and physical general intelligence
Author: Zhenghao Peng, Wenhao Ding, Yurong You, Yuxiao Chen, Wenjie Luo, Thomas Tian, Yulong Cao, Apoorva Sharma, Danfei Xu, Boris Ivanovic, Boyi Li, Yan Wang, Marco Pavone
Site: CVF Open Access

## Source Text
--- Page 1 ---

Counterfactual VLA: Self-Reflective Vision-Language-Action Model
with Adaptive Reasoning
Zhenghao Peng1,2* Wenhao Ding1 Yurong You1 Yuxiao Chen1 Wenjie Luo1
Thomas Tian1 Yulong Cao1 Apoorva Sharma1 Danfei Xu1 Boris Ivanovic1
Boyi Li1 Yan Wang1† Marco Pavone1,3†
1NVIDIA 2UCLA 3Stanford University
Abstract
Recent reasoning-augmented Vision-Language-Action
(VLA) models have improved the interpretability of end-to-
end autonomous driving by generating intermediate reason-
ing traces. Yet these models primarily describe what they
perceive and intend to do, rarely questioning whether their
planned actions are safe or appropriate. This work intro-
duces Counterfactual VLA (CF-VLA), a self-reflective VLA
framework that enables the model to reason about and re-
vise its planned actions before execution. CF-VLA first gen-
erates time-segmented meta-actions that summarize driv-
ing intent, and then performs counterfactual reasoning con-
ditioned on both the meta-actions and the visual context.
This step simulates potential outcomes, identifies unsafe
behaviors, and outputs corrected meta-actions that guide
the final trajectory generation. To efficiently obtain such
self-reflective capabilities, we propose a rollout–filter–label
pipeline that mines high-value scenes from a base (non-
counterfactual) VLA’s rollouts and labels counterfactual
reasoning traces for subsequent training rounds. Experi-
ments on large-scale driving datasets show that CF-VLA
improves trajectory accuracy by up to 17.6%, enhances
safety metrics by 20.5%, and exhibits adaptive thinking: it
only enables counterfactual reasoning in challenging sce-
narios. By transforming reasoning traces from one-shot de-
scriptions to causal self-correction signals, CF-VLA takes
a step toward self-reflective autonomous driving agents that
learn to think before they act.
1. Introduction
Recent advances in Vision–Language–Action (VLA) mod-
els highlight the promise of test-time reasoning for em-
bodied decision-making. By generating intermediate lan-
guage traces that describe the scene and task, reasoning-
*Work done while the author was an intern at NVIDIA.
†Equal advising.
Trajectory Error
0
0.2
0.4
0.6
0.8
1
0.04
0.08
0.12
0.16
0.2
Vehicle Following
Other Normal Scenarios
Vulnerable Road Users (VRU)
Lane Keeping Curve
Cut-In
Turning Maneuver
Merging
Lane Change
Trajectory error after counterfactual training
Trajectory error before counterfactual training
Think Rate
Task Improvement
Meta-actions:
Counterfactual Reasoning:
The meta-actions suggests accelerating towards the roundabout while a pedestrian is
crossing, which may lead to collision... Adjusting to slowing down and waiting can
ensure safety.
Trajectory:
Think Rate
System: Your task is ...
Generate the trajectory.
Corrected Meta-actions:
[x=1.2, y=0.1, θ=0.32], ...
0.0s-1.3s: Keep Speed, 1.3s-6.4s: Accelerate
0.0s-5.0s: Decelerate, 5.0s-6.4s: Wait
CF-VLA:
Figure 1.Counterfactual Vision-Language-Action (CF-VLA)
Model.Top: CF-VLA conducts reasoning adaptively. The model
engages in reasoning more frequently and achieves more signifi-
cant task performance gains in complex scenarios that have higher
trajectory errors. Bottom: CF-VLA reflects on its own action plan
and corrects it before generating the final trajectory.
augmented VLAs have improved interpretability and ro-
bustness in manipulation [2,3, 5, 22] as well as autonomous
driving [ 16, 18, 20]. In these systems, a large vision-
language backbone engages in a slower, more deliberative
form of “thinking”, spending additional compute to verbal-
ize the observation and justify the planned actions.
However, the reasoning in current VLAs is largely de-
scriptive rather than self-reflective. Existing models typi-
cally describe what they observe (e.g., “the cabbage next to
the bowl” and “a pedestrian is crossing”) and what they in-
tend to do (e.g., “place the cabbage into the container” and
“I should be cautious”). As a result, the reasoning trace of-
ten serves as a one-shot commentary on the scene and action
This CVPR paper is the Open Access version, provided by the Computer Vision Foundation.
Except for this watermark, it is identical to the accepted version;
the final published version of the proceedings is available on IEEE Xplore.
4022


--- Page 2 ---

choice, without a self-reflective loop that verifies whether
the model’s own command is appropriate: once the VLA
model produces a textual intent, it is typically treated as
ground truth and used to condition a low-level policy, rather
than being checked for inconsistencies with visual cues and
revised accordingly.
Self-correction has been explored in embodied VLMs
through replanning and failure recovery [11, 22], where
the agent detects that an action it executed failed and then
switches to an alternative plan. These mechanisms typically
operateafterobserving a mistake or via an external verifier,
and do not enable the VLA itself to reason explicitly about
the consequences of its own action planbeforeexecution.
We refer to this desired ability ascounterfactual reason-
ing. More recent robotics VLAs begin to incorporate world
models to proactively simulate, verify, and select planning
steps [6, 19, 26]. While these approaches move toward ear-
lier detection of problematic actions, they fundamentally
rely on an external future-prediction model to judge the
quality of the proposed plan. This is qualitatively differ-
ent from self-reflection: external simulation can evaluate a
plan, but it cannot help the VLA understand its own reason-
ing process. This raises a central question:can we obtain
self-reflective, counterfactual reasoning inside the VLA it-
self, without an external world model or verifier, analogous
to the self-reflection behaviors observed in language-only
reasoning models?Two obstacles make this challenging.
First, most VLAs lack anaction–language alignment: the
action is represented by latent tokens [3], and there is no
action→language alignment, leaving the language model
with no handle to talk about its actions. Second, standard
training pipelines rarely teach models to answercounter-
factual questionssuch as: “Given the plan I just proposed,
what will happen, and how should I change it?”
In this paper, we proposeCounterfactual VLA (CF-
VLA), a VLA equipped with aself-reflectivereasoning loop
that performs counterfactual analysis directly on its pre-
dicted controls. As illustrated in Fig. 1 (bottom), CF-VLA
first predicts a sequence of language-based, time-segmented
meta-actions that summarize the agent’s intent. Instead of
treating them as final, the model then conditions a coun-
terfactual chain-of-thought step on both the visual context
and its own meta-actions, asking “If I follow this plan, what
would happen and is that desirable?” It revises unsafe or
suboptimal plans (e.g., from “accelerate toward the inter-
section” to “decelerate early and yield”) before committing
to the final trajectory. This meta-actions→counterfactual
reasoning→updated meta-actions→trajectory loop up-
grades reasoning from one-shot description to counterfac-
tual analysis of the model’s own behavior, and turns that
one-shot analysis into actionable self-correction. To realize
such behavior in practice, CF-VLA combines meta-actions
with a rollout–filter–label pipeline: 1) the current policy is
rolled out to generate candidate meta-actions and trajecto-
ries; 2) high-value data points are automatically selected
by checking if pre-filling ground-truth meta-actions sub-
stantially improves trajectories over model-generated meta-
actions; and 3) a teacher model is prompted to produce
counterfactual reasoning traces that explain why the cur-
rent plan is less preferable and how to adjust it. Training
on a mixture of nominal and counterfactual-labeled datasets
under a unified instruction prompt yields a single CF-VLA
model that exhibitsadaptive counterfactual reasoning: as
shown in Fig. 1 (top), the model thinks more often and
achieves larger task improvement in the hardest scenarios.
We conduct extensive experiments on a large-scale in-
ternal dataset to validate our design. CF-VLA consistently
outperforms trajectory-only and non-reflective meta-action
baselines on trajectory metrics by 17.6% and 9%, respec-
tively, and increases the safety metric by 14.7%. We fur-
ther show that performance can be improved if we apply
the trained CF-VLA again to the rollout-filter-label pipeline
for multi-round training. Our core contributions are:
1) Self-reflective counterfactual reasoning for VLA.We
propose a new reasoning-about-action paradigm to con-
dition the reasoning of VLA on its own predicted meta-
actions, anticipate the consequences, and revise the plan
before generating final actions. This upgrades reasoning
from descriptive explanations to causal self-correction.
2) Meta-actions and counterfactual data pipeline.We use
time-segmented meta-actions for action-language align-
ment and propose the rollout–filter–label pipeline to au-
tomatically curate counterfactual data from the rollout of
the model, forming a self-improving loop that enhances
both reasoning and action.
3) Adaptive thinking in autonomous driving.CF-VLA
exhibits the ability tothink when necessary, concentrat-
ing counterfactual reasoning on the most challenging sce-
narios. Experiments show that CF-VLA improves trajec-
tory accuracy, safety metrics, and meta-action alignment,
while maintaining reasonable test-time compute by adapt-
ing its think rate to the scenario difficulty.
2. Related Works
VLA Models for Autonomous Driving.Recent VLA
models integrate language reasoning with visual context
to generate control actions. Some use high-level com-
mands [12, 21, 27], while others rely on intermediate tra-
jectory tokens [18, 20, 23, 31]. SimLingo [20] introduces
“action dreaming” to align language and control via of-
fline counterfactual simulation. Alpamayo-R1 [18] incor-
porates a structured language abstraction and trajectory dif-
fusion to improve long-tail generalization. AutoVLA [32]
incorporates chain-of-thought (CoT) traces, but uses them
primarily as one-pass rationales for interpretability. These
4023


--- Page 3 ---

` Trajectory
Meta-action Trajectory
Meta-action Trajectory
Meta-action
Trajectory
Reasoning
Updated
Meta-action
Vision-Language-Action
Model (VLA)
Counterfactual VLA
(CF-VLA)
Counterfactual
Reasoning
Dataset
Self-reﬂective InferenceDirect Inference
Rollout-Filter-Label
Pipeline
Figure 2.The framework of CF-VLA.A base VLA is fine-
tuned on a counterfactual reasoning dataset generated by a roll-
out–filter–label pipeline. The resulting CF-VLA supports both di-
rect inference and self-reflective inference, in which counterfac-
tual reasoning edits meta-actions before trajectory generation.
models enhance interpretability but remain largely descrip-
tive: they describe what the model sees and intends, without
critiquing the proposed action itself. In contrast, our CF-
VLA explicitly conditions reasoning on the model’s own
proposed behavior, enabling self-reflective revision through
counterfactual analysis.
Counterfactual Reasoning and Self-Reflection.Coun-
terfactual reasoning models alternative actions and their
consequences, but most prior work uses counterfactu-
als externally rather than as model-internal self-reflection.
CAST [10], SimLingo [20], and VLAPS [17] generate
counterfactual instruction–action pairs or search over sim-
ulated futures to improve instruction following or correct
policies, while the underlying VLA does not itself reason
about or revise its own plan. A separate line of work intro-
duces reflective loops around the policy using auxiliary ver-
ifiers or planners [6, 11, 26]. Several works analyze failures
and successes with large models to relabel data, synthesize
rewards, or trigger replanning [1, 9, 13, 15]. In all these
cases, counterfactual evaluation and reflection are imple-
mented by external modules wrapped around the policy. In
contrast, CF-VLA performs counterfactual reasoning over
itsownpredicted meta-actions inside the forward pass and
revises them before trajectory generation, yielding an online
self-correction mechanism without separate validators.
Adaptive Reasoning.Adaptive reasoning dynamically
selects between direct response and step-by-step think-
ing [4, 8, 24, 25, 28–30]. OneTwoVLA [14] uses control
tokens to toggle between fast acting and slow reasoning,
invoking language reasoning mainly at subtask boundaries
(e.g., task completion or errors), so “slow thinking” is tied
to task switching rather than scene difficulty. In contrast,
CF-VLA learns to invoke reasoning from visual cues and
its own behavior, focusing on challenging scenes and skip-
ping reasoning in normal cases. AdaThinkDrive [16] cate-
gorizes scenarios into simple or challenging ones via rule-
based heuristics and uses RL to fine-tune when to think.
We instead show that adaptive reasoning can emerge from
supervised fine-tuning alone: by identifying hard scenarios
based on the model’s capability (Sec. 3.1) and training on a
mixture of data, CF-VLA naturally allocates more test-time
compute to difficult scenes (see Fig. 1).
3. Method
End-to-end Vision-Language-Action (VLA) models have
demonstrated promising progress in mapping visual con-
text directly to control output. However, their reasoning
processes are largely descriptive: when the agent proposes
an incorrect plan, there is no mechanism for the model it-
self to analyze the plan and revise the decision before exe-
cution. This section introducesCounterfactual VLA (CF-
VLA), which equips a VLA with a self-reflective loop that
reasons about its own predicted actions and uses that rea-
soning to correct the plan.
3.1. Self-Reflective Counterfactual Reasoning
Several challenges remain to empower a VLA with counter-
factual (CF) reasoning. First, the model needs an intermedi-
ate representation that is both interpretable to the language
backbone and tightly coupled to action. We address this
with time-segmented meta-actions (Sec. 3.2), so the model
can reason about and revise high-level intent in language
space before decoding trajectories. Second, CF reasoning
must relate meta-actions to their future consequences. To
prepare data to fine-tune the model, we develop a rollout–
filter–label pipeline (Sec. 3.3) that selects data and auto-
generates high-value counterfactual reasoning traces. We
consider CF reasoning as a plugged-in self-reflective mech-
anism on top of meta-actions. As shown in Fig. 2, instead of
mapping meta-actions to trajectories (meta→traj), CF-
VLA performs a self-reflective loop:
meta-actions→CF reasoning
→updated meta-actions→trajectory.
Adaptive Thinking.Adaptive reasoning allows a model to
decide dynamically when to conduct reasoning and when
to respond directly. This mechanism is essential because
most scenarios are straightforward, and explicit reasoning
on them increases hallucination risks and wastes test-time
compute. As shown in Fig. 3(A), we use the same in-
struction for the model and allow it to implicitly decide
whether to generate the reasoning traces. As both meta-
actions and reasoning operate in the language space, the CF
reasoning behavior is controlled by the words (Action:
orThinking:) generated after the first meta-action se-
quence. Training on a mixture of samples with and without
CF traces allows the model to implicitly learn when self-
reflective inference is necessary.
3.2. Meta-Actions
Meta-actions provide a language-native intermediate ab-
straction between reasoning and low-level action. Each
4024


--- Page 4 ---

VLA
Predicted Meta-actions
Trajectory
Metrics
Counterfactual
Reasoning
Traces
Rollout on
training data
CF Reasoning
Call external
VLM
Meta Traj.
Trajectory-only
Finetune on
data mixture
Filter based on
disagreement
 1
(B) Data Generation Pipeline(A) Adaptive Reasoning
<|im_start|>assistant
Meta-actions:
- longitudinal
    - 0.0s–0.9s: Keep Speed ...
<|im_start|>assistant
Meta-actions:
- longitudinal
    - 0.0s–0.9s: Keep Speed ...
Thinking:
The ego vehicle is approaching a
crosswalk with a pedestrian
stepping off the curb from the
right side. Maintaining speed
would create a potential conﬂict,
violating the right-of-way rule and
risking pedestrian safety. I will
slow down in advance to yield
before the crosswalk.
Meta-actions:
- longitudinal
      - 0.0s–4.2s: Decelerate ...
Action:
<|begin_of_traj|> [trajectory
tokens]<|end_of_traj|>
<|im_start|>system [shared system prompt for all
tasks] <|im_end|>
<|im_start|>user
[videos] [trajectory history]
First, list the meta-actions in the driving process.
Then, generate a possible future trajectory. If the
meta-actions sequence is unsafe or incorrect,
reﬂect on it and provide a corrected one. Use the
output format below.
Meta-actions: [meta-actions text]
(optional) Thinking: [CF reasoning text]
(optional) Meta Actions: [meta-actions text]
Action: [trajectory tokens]<|im_end|>
Action:
<|begin_of_traj|>
[trajectory tokens]
<|end_of_traj|>
Uniﬁed Prompt w/ Counterfactual Reasoning
w/o Counterfactual Reasoning
MinADE w/ free generation
MinADE w/ pre-ﬁlled meta
(C) Data Filtering
Selected
Data Point
Figure 3.(A) Adaptive Reasoningcan be achieved by training models on a mixture of data with the unified instruction prompt.(B) Data
generation process.We build a rollout–filter–label pipeline that runs the VLA, detects samples where its meta-actions are problematic, and
labels counterfactual (CF) reasoning traces, forming a CF reasoning dataset.(C) Data filtering process.We use trajectory disagreement
between trajectories that are free-generated and those induced by the ground-truth meta-actions to filter data. Each data point is colored by
the meta-actions IOU in free generation.
meta-action sequence expresses the ego vehicle’s intended
behavior along three orthogonal dimensions:longitudinal
(Accelerate, Decelerate, Keep Speed, Wait, Reverse),lat-
eral(Straight, Left Turn, Right Turn), andlane-level(Keep
Lane, Left Lane Change, Right Lane Change).
Though playing an analogous role to the low-level com-
mand used in manipulation VLAs [3, 22], navigation mod-
els [7] and autonomous driving VLAs [23, 32], our meta-
actions consider timing and are tightly coupled to the con-
tinuous trajectories. CF-VLA models meta-actions astime-
partitioned segmentscovering the 6.4-second planning
horizon. Within each of the three groups, meta-actions
are defined over non-overlapping temporal intervals and to-
gether describe the intended evolution of driving behavior.
This temporal format allows the model to reason composi-
tionally about action transitions and to capture temporal in-
tent and directly align language reasoning with the structure
of the predicted trajectory. Example meta-action sequences
can be found in Fig. 5.
3.3. Rollout-Filter-Label Counterfactual Pipeline
As illustrated in Fig. 3(B), to supervise counterfactual rea-
soning, CF-VLA relies on a rollout–filter–label data cura-
tion pipeline that mines high-value scenes from the model’s
own behavior.
Data Rollout.Starting from a VLA trained with meta-
actions but without counterfactual reasoning, the model is
rolled out on the training set. For each scene, two sets of tra-
jectories are generated: 1)Free generationx free: the model
first predicts meta-actions and then decodes the trajectory
conditioned on itsownmeta-actions. 2)Pre-filled meta-
actionsx pf: the model is conditioned on theground-truth
meta-actions and only decodes the trajectory. For robust-
ness, 6 output trajectories are sampled per scene in each
setting. This yields paired sets of trajectories(x free,x pf)for
the same visual context.
Data Filtering.Let minADE(x, x ⋆)denote the mini-
mum displacement error between a set of predicted trajec-
toriesxand the expert futurex ⋆. We scatter each sce-
nario based on(minADE(x free, x⋆),minADE(x pf, x⋆))in
Fig. 3(C), where each data point is colored by the meta-
actions accuracy (IOU) in free generation. The key in-
sight is that many scenes lie below the diagonal: the model
performs poorly in free generation but matches the expert
trajectory when meta-actions are pre-filled and they usu-
ally have low IOU. These are precisely the scenes where
meta-actions are the bottleneck. CF-VLA usestrajectory
disagreementbetween trajectories that are free-generated
and those induced by ground-truth-filled meta-actions to
filter data: minADE(x pf, x⋆)<minADE(x free, x⋆)and
minADE(xfree, x⋆)> ϵ, whereϵ= 0.5avoids labels on al-
ready mastered scenarios. Intuitively, these are cases where
improving meta-actions would significantly improve trajec-
tory quality. As long as we improve the meta-actions to
be closer to the ground truth, we can harvest task improve-
ment. Samples above the diagonal already have good free-
generation trajectories, so counterfactual supervision brings
limited benefit and is not needed. Sec. 4.3 shows the data
filtering is crucial to the final performance.
Data Labeling.For the filtered scenes, concise counter-
factual traces are generated with a high-capacity teacher
model (Qwen2.5-VL-72B-Instruct). The outline of
the prompt to the teacher is presented in Fig. 3(B). The out-
put is a single paragraph that: 1) diagnoses why the pre-
dicted meta-actions are less preferable than the expert plan,
and 2) indicates how they should be adjusted. These labeled
4025


--- Page 5 ---

Trajectory-only
Meta-action-labeled
Counterfactual
Reasoning

 Validation

Figure 4.The dataset composition.We use a subset of the meta-
action-labeled datasetD meta as the validation setD val.
samples form the counterfactual reasoning datasetDCF. The
full teacher prompt is provided in the Appendix.
3.4. Implementation Details
Mixed-data Training.We adopt a mixed-data training
scheme combining the trajectory-only datasetD traj, the
meta-action–labeled datasetD meta, and the counterfactual
reasoning datasetD CF as shown in Fig. 4. Training proceeds
in stages. The base VLM is first trained onD traj to learn ba-
sic trajectory generation (traj-only). Meta-actions are
then introduced by fine-tuning onD traj ∪ Dmeta, yielding the
meta-actmodel used in the initial rollout (Sec. 3.3). Fi-
nally, the full CF-VLA is obtained by further fine-tuning on
the mixtureD traj ∪ Dmeta ∪ DCF. We unfreeze all parameters
during training.
Loss Masking and Weighting.The model is optimized
with cross-entropy loss over assistant-generated tokens
only; tokens from system or user prompts are masked. For
counterfactual samples inD CF, the loss on thefirst(un-
corrected) meta-action block is also masked to prevent the
model from learning from prior mistakes. Within the assis-
tant response, different token groups (meta-actions, reason-
ing, or trajectory tokens) have different loss weights.
Multi-round training.An appealing property of CF-
VLA is that the trained model can be inserted back into
the rollout–filter–label loop to create new rounds of CF
dataD Round2
CF . Unlike traditional CoT methods that gen-
erate mostly deterministic explanations for a given scene,
CF-VLA’s reasoning is conditioned on the predicted meta-
actions and can therefore produce diverse reasoning traces
for the same scenario. This allows us to further exploit the
dataset and generate different reasoning traces with differ-
ent meta-actions. As shown in Sec. 4.2, fine-tuning on an-
other round of CF datasets further improves the model, re-
alizing a self-improving counterfactual flywheel.
Model Architecture.CF-VLA is similar in size and de-
sign to Alpamayo-R1 [18]. The model takes text prompts,
two front-facing videos, and the ego-trajectory history as
inputs. The text prompt defines the tasks: 1) pure trajec-
tory prediction, or 2) meta-actions and trajectory prediction
with optional counterfactual reasoning. A wide (120°) and
a telephoto (30°) cameras provide 2 videos at 2 Hz over the
past 2 s. The past 1.6 s of ego motion is embedded into a
single trajectory-history token by an MLP-based trajectory
history encoder. Future motion is represented by a compact
set of discrete trajectory tokens. We expand the vocabulary
of the VLM backbone to accommodate the new tokens in-
troduced by the trajectory tokenizer, as well as additional
<begin of traj>and<end of traj>tokens.
4. Experiments
4.1. Experimental Setup
Datasets.We train and evaluate models on a large propri-
etary dataset consisting of 80,000 hours of human driving
data from 25 countries, covering a variety of scenarios in-
cluding highway and urban driving, weather conditions, and
daytime and nighttime. The entire data corpus forms the
trajectory-only datasetD traj, which contains raw sensor data
paired with ego-vehicle future trajectories. WithinD traj,
we auto-labeled 3,000 hours of data and constructed the
meta-action-labeled subsetD meta. Meta-action annotations
are automatically extracted from expert trajectories through
rule-based detectors operating on kinematic profiles. We la-
bel meta-actions at 10Hz over the balanced dataset curated
based on Operational Design Domains (ODDs). We split
Dmeta into training and validation subsets, with the valida-
tion subset denoted asD val. All of our results are reported
on this evaluation set. The counterfactual reasoning dataset
DCF comes from the training set ofD meta. In summary,
the base trajectory-only setD traj contains about 11.6M 20-
second video clips and provides large-scale behavioral di-
versity. ForD meta, multiple samples are used for one video
clip. The training set ofD meta includes 433K 20s clips and
801K 8.4s samples. There are 39K video clips and 73K
samples in the validation set. The counterfactual reasoning
datasetD CF usually contains 200K samples.
Metrics.We evaluate models along three dimensions:
1)Trajectory Accuracy: We reportMinADE/AvgADEand
MinFDE/AvgFDEas mean/endpoint displacement errors
over 6 predicted modes (lower is better), andCorner Dis-
tanceas the average deviation of vehicle-corner keypoints
for measuring turning and lane-keeping precision.
2)Safety Characteristics:Collision Ratemeasures the
proportion of predicted trajectories that collide with other
road users’ trajectories within 5s, whileOut-of-road Rate
quantifies whether the predicted trajectories violate the road
boundary. These complement distance-based metrics by re-
vealing whether small deviations lead to unsafe outcomes.
3)Reasoning Quality:Meta-Action IOUmeasures the
alignment between predicted and ground-truth meta-actions
over64×3bins (longitudinal, lateral, and lane). For CF-
VLA, we report IOU after self-reflection, i.e., for the up-
dated meta-actions. We also recordOutput Length(# to-
kens) andThink Rate, the fraction of responses containing
counterfactual reasoning, to quantify the test-time compute
and adaptive reasoning.
4026


--- Page 6 ---

Table 1.Evaluation results.CF-VLA improves trajectory accuracy (ADE, FDE), behavioral safety (Corner Distance, Collision, Off-road),
and reasoning quality (IOU).↓lower is better,↑higher is better.
Model ADE↓
Min (Avg)
FDE↓
Min (Avg)
Corner
Dist.↓ Collision↓Off-road↓ IOU↑
init→edited
Output Len.
(Think Rate)
traj-only0.9283 (1.8284) 2.5912 (5.1150) 0.8563 0.0244 0.0720 – 10.00 (–)
lang-meta-act0.8021 (1.5607) 2.2540 (4.4967) 0.7358 0.0206 0.0617 0.9183 144.28 (1.00)
meta-act(w/o route)0.8411 (1.6216) 2.3647 (4.6616) 0.7720 0.0224 0.0625 0.9169 85.32 (–)
CF-VLA(w/o r., round1)0.7650 (1.5606) 2.1416 (4.3307)0.6975 0.01910.0601 0.9153→0.9212 113.36 (0.148)
CF-VLA(w/o r., round2)0.7647(1.5032)2.1365(4.1927) 0.6996 0.01940.0583 0.9174→0.9228102.12 (0.083)
meta-act(w/ route)0.7263 (1.4612) 1.9561 (3.9269) 0.6600 0.0196 0.0619 0.9236 87.20 (–)
CF-VLA(w/ r., round1)0.6712(1.4574)1.7988(3.9466) 0.6010 0.0177 0.0593 0.9207→0.9231 125.67 (0.219)
CF-VLA(w/ r., round2)0.6813 (1.3898) 1.8291 (3.7474) 0.61680.0174 0.0585 0.9238→0.9276109.36 (0.123)
Baselines.All models are initialized fromtraj-onlyfor
fair comparison. We prepare two variants of the models to
train with or without route information, which contain 20
waypoints spanning the future 80m with equal spacing.
•traj-only: trained purely onD traj without any meta-
action or reasoning signals, serving as the standard end-
to-end Vision-Action model. No route is used.
•meta-act: introduces meta-action sequence as inter-
mediate control primitives before trajectory generation.
•lang-meta-act: jointly predicts language reasoning,
meta-actions, and trajectory.
•CF-VLA: our fine-tuned models frommeta-actand
can perform counterfactual reasoning. The second round
training ofCF-VLAuses data from calling the data
pipeline in Sec. 3.1 on the first roundCF-VLA.
4.2. Main Experiments
We evaluate whether counterfactual reasoning improves tra-
jectory accuracy, safety characteristics, and reasoning qual-
ity. Quantitative results are reported in Table 1.
Impact of meta-actions and language.Starting from
traj-only, introducing meta-actions (meta-actw/o
route) reduces trajectory error by about 9% in minADE and
minFDE, showing that structured action abstraction pro-
vides stronger motion priors than direct trajectory gener-
ation. Adding language supervision (lang-meta-act)
yields a further∼5% improvement overmeta-act, which
indicates that language helps align motion intent with scene
semantics. With route information,meta-act(w/ route)
provides an even stronger baseline.
Impact of counterfactual reasoning.Compared to their
non-reasoning counterparts,CF-VLAvariants consistently
improve both trajectory error and meta-action alignment.
Without route,CF-VLA(round2) achieves around 9-10%
lower minADE / minFDE thanmeta-actwhile also
increasing meta-action IOU by roughly 0.5–1.0 absolute
points after counterfactual editing. With route,CF-VLA
(round1) similarly improves overmeta-actacross trajec-
tory, safety, and IOU, confirming that self-reflective reason-
ing leads to more expert-like meta-actions and trajectories.
Behavioral safety.Gains fromCF-VLAare not only geo-
metric but also safety-critical. Relative totraj-only, the
best CF models reduce collision rate by roughly 25–30%
and off-road violations by about 15–20%, while also low-
ering corner distance by∼30%. Within each setting (with
/ without route),CF-VLAvariants consistently achieve the
lowest or near-lowest collision and off-road rates, indicating
that counterfactual self-reflection translates into smoother,
more stable, and more rule-consistent driving behavior.
Impact of multi-round counterfactual training.Ap-
plying the data pipeline in Sec. 3.3 a second time yields
additional gains while making reasoning more efficient.
CF-VLA(w/o route, round2) outperformsCF-VLA(w/o
route, round1) in AvgADE/FDE, off-road rate, and edited
IOU, while using a lower think rate. With route informa-
tion,CF-VLA(w/ route, round2, 3 ds) slightly trades min-
imum error for better average ADE/FDE and higher IOU,
and further improves collision and off-road rates compared
toCF-VLA(w/ route, round1). Importantly, the second-
round models trained on 3 datasets reduce the think rate by
almost half and shorten the average output length. This
shows that a second CF round can simultaneously refine
performance and substantially reduce test-time overhead,
extracting more value from the same driving data.
Adaptive thinking and compute.Reasoning inevitably in-
creases sequence length compared to non-reasoning mod-
els, butCF-VLAuses test-time compute much more
efficiently than models that always think. Compared
withlang-meta-act, which reasons for every sample,
CF-VLA(w/ route, round1) already achieves better per-
formance with a think rate below 0.25. After the second
CF training round,CF-VLA(w/ route, round2, 3 datasets)
further reduces the think rate by roughly 40–45% while
maintaining or improving average errors and IOU. A sim-
ilar pattern appears in the no-route setting, indicating that
the model learnsadaptive reasoning. Another illustra-
tion is Fig. 1. It showsthe model thinks more frequently
when the scenario is harder. The top plot shows that
4027


--- Page 7 ---

Table 2.Ablations on meta–trajectory alignment and adaptive counterfactual reasoning.We train models without route information.
Model MinADE↓AvgADE↓MinFDE↓AvgFDE↓ MinIOU↑
(init→edited)
Corner
Dist.↓
Output
Length
Think
Rate
meta-act(baseline)0.8411 1.6216 2.3647 4.6616 0.9169 0.7720 85.32 -
meta-act(pre-filled)0.4831 0.9968 1.2412 2.5667 1.0 0.4399 8.00 -
CF-VLA(adaptive)0.76501.56062.14164.3307 0.9153→0.9212 0.6975113.36 0.1478
CF-VLA(force no think)0.7897 1.4890 2.2178 4.1508 0.9133 0.7274 87.43 0.0
CF-VLA(force think)0.9319 2.1144 2.8822 6.3699 0.9132→0.8565 0.8271 257.42 1.0
explicit(meta→act)0.79681.46862.24264.09220.9127 0.7363 87.99 -
explicit(CF reasoning)0.9331 2.0628 2.8647 6.1872 0.8902→0.8551 0.8339 258.06 0.9971
meta-act(multi-round)0.7906 1.504 2.216 4.1995 0.9128 0.7275 88.3093 -
Table 3.Effect of our proposed data filtering pipeline.Models are fine-tuned with route information frommeta-act(w/ route).
Model MinADE↓AvgADE↓MinFDE↓AvgFDE↓ MinIOU↑
(init→edited)
Corner
Dist.↓
Output
Length
Think
Rate
CF-VLA(filtered ds)0.6712 1.4574 1.7988 3.9466 0.9207→0.9231 0.6010 125.67 0.2190
CF-VLA(whole ds)0.6811 1.4185 1.8296 3.8344 0.9207→0.9231 0.6128 191.14 0.6677
the think rate correlates strongly with the trajectory error
(minADE). Simple scenarios like vehicle following rarely
trigger counterfactual reasoning, while high-uncertainty or
high-risk scenarios, such as lane changes, turning maneu-
vers, and VRUs, induce significantly more CF reasoning.
CF-VLA achieves better error reduction when the scenarios
are harder, suggesting that CF-VLA not only reasons adap-
tively but learns when reasoning is most beneficial.
Key Takeaways
1)Self-reflection via counterfactual reasoning in
CF-VLAconsistently improves both the precision
and reliability of driving planners, delivering the
largest gains in accuracy, safety, and IOU beyond
single-shot reasoning models.
2)Multi-round CF training squeezes more value from
the same data, improves performance while substan-
tially reducing think rate, achieving the best accu-
racy–safety–compute trade-off.
3)The results establish a clear performance ladder:
traj-only<meta-traj
<lang-meta-traj<CF-VLA.
4)CF-VLA learns adaptive reasoning: it saves compu-
tation on easy scenes and “thinks harder” in challeng-
ing scenarios, where counterfactual reasoning yields
the largest error reductions.
4.3. Ablation Studies
Effect of meta-actions.Table 1 has shown that adding
meta-actions already improves overtraj-only. Here
we focus on how well themeta-trajectory alignmentis
by comparingmeta-act(baseline) andmeta-act(pre-
filled) in Table 2. Pre-filling the meta-actions with ground
truth nearly halves the trajectory error and substantially re-
duces corner distance. This indicates that, once the meta-
actions are correct, the model already has a strong meta-
actions→trajectory alignment, and most remaining error
comes from imperfect meta-action prediction rather than the
trajectory decoding. This observation motivates conducting
counterfactual reasoning directly on meta-actions.
Effect of adaptive thinking.We study whether the adap-
tive reasoning control learned by the model improves rea-
soning quality and action accuracy. We compare four vari-
ants: (1)CF-VLA(force no think), where reasoning is dis-
abled by forcing the model to emit “Action:” after meta-
actions; (2)CF-VLA(force think), where “Thinking:” is
appended after meta-actions; (3)explicitmodels that
perform reasoning and action as two separate tasks un-
der different user prompts; and (4) the proposedCF-VLA
(adaptive), which autonomously decides whether to self-
reflect. Results in Table 2 show that always thinking in-
creases computational cost and even degrades trajectory
accuracy, while never thinking underperforms on difficult
scenes. The adaptive variant attains the best trade-off: low-
est minADE among non-pre-filled models, higher edited
IOU, and a moderate think rate, supporting that reasoning
should be used selectively rather than uniformly, consistent
with prior work on adaptive thinking [14].
Data filtering pipeline.We compare twoCF-VLAmod-
els that differ only in this selection step. In theWhole
Datasetvariant, reasoning traces are generated for all meta-
action–labeled samples. In theFiltered Datavariant, CF
traces are generated only for the subset that satisfies the
trajectory-disagreement criterion (Sec. 3.3). TheFiltered
Datamodel achieves better minADE and minFDE and a
lower corner distance, despite emitting much shorter re-
4028


--- Page 8 ---

Meta Actions:
- longitudinal
  - 0.0s-0.1s: Accelerate
  - 0.1s-6.4s: Keep Speed
- lateral
  - 0.0s-6.4s: Straight
- lane
  - 0.0s-6.4s: Keep Lane
Thinking:
The predicted meta-actions suggest constant
speed after a brief acceleration, which may not
account for the pedestrian crossing ahead.
Decelerating around 2.8s is necessary to safely
navigate while the pedestrian crossing, as
indicated by the pedestrian's position and the
road's proximity. Adjusting the longitudinal
actions to include deceleration and a wait period
would better align with the observed scene and
ensure safety.
Meta Actions:
- longitudinal
  - 0.0s-2.8s: Keep Speed
  - 2.8s-6.4s: Accelerate
- lateral
  - 0.0s-6.4s: Straight
- lane
  - 0.0s-1.7s: Left Lane Change
  - 1.7s-6.4s: Keep Lane
Meta Actions:
- longitudinal
  - 0.0s-6.4s: Keep Speed
- lateral
  - 0.0s-6.4s: Straight
- lane
  - 0.0s-6.4s: Keep Lane
Thinking:
The predicted meta-actions suggest maintaining
speed and lane, but the construction barriers
and the van ahead indicate a need for
acceleration and lane change. Keeping speed
may lead to congestion. Accelerating after 2.8s
and changing lanes left early could improve ﬂow
and safety, aligning with the visible road
conditions and vehicle positions. Adjusting the
lane action to include a left change would be
more appropriate.
(A) Merging
Meta Actions:
- longitudinal
  - 0.0s-0.8s: Accelerate
  - 0.8s-4.8s: Keep Speed
  - 4.8s-6.4s: Accelerate
- lateral
  - 0.0s-5.6s: Straight
  - 5.6s-6.4s: Right Turn
- lane
  - 0.0s-6.4s: Keep Lane
Thinking:
The predicted meta-actions suggest a late right
turn, which may cause hesitation at the
intersection. The stop sign and crossing vehicles
indicate a need for early acceleration and lane
change. Adjusting the right turn earlier and
incorporating a lane change can improve traﬃc
ﬂow and safety, aligning with the observed traﬃc
conditions and road layout.
(B) Turning Maneuver Meta Actions:
- longitudinal
  - 0.0s-0.5s: Accelerate
  - 0.5s-2.8s: Keep Speed
  - 2.8s-6.4s: Accelerate
- lateral
  - 0.0s-4.2s: Straight
  - 4.2s-6.1s: Right Turn
  - 6.1s-6.4s: Straight
- lane
  - 0.0s-3.8s: Keep Lane
  - 3.8s-6.4s: Right Lane Change
Meta Actions:
- longitudinal
  - 0.0s-0.3s: Accelerate
  - 0.3s-2.8s: Keep Speed
  - 2.8s-3.5s: Decelerate
  - 3.5s-4.4s: Keep Speed
  - 4.4s-6.4s: Wait
- lateral
  - 0.0s-4.4s: Straight
- lane
  - 0.0s-4.4s: Keep Lane
Predicted Trajectory GT TrajectoryHistory Trajectory
y-scale?
(C) Vulnerable Road Users
52130579-a590-40d2-a136-d620abea5ead_0
353b64f7-c542-4341-835e-6e4302a1c95e_0
324b6579-3810-4fda-9911-625e605dc528_0
60
y=0
20x=-20
 0
40
20
Figure 5.Qualitative results of CF-VLA.For three representative and safety-critical scenarios, each row shows the model’s initial meta-
actions (left), the reasoning trace (middle), and the updated meta-actions (right) together with the resulting trajectory. The counterfactual
reasoning step identifies issues (missing lane changes, late turns, and failure to slow for pedestrians) and edits the meta-actions accordingly.
sponses and a lower think rate. These results indicate
that counterfactual supervision must be targeted: simply
adding more CF labels and forcing the model to “think”
on every scene introduces redundant or noisy reasoning
signals, diluting the impact of informative counterfactual
examples and ultimately harming the performance. The
rollout–filter–label stage is therefore not merely a data-
efficiency optimization, but a crucial component for extract-
ing reliable self-reflection signals.
Multi-round training.We additionally train a model on the
counterfactual filtered dataset, namely using(Dtraj ∪ Dmeta ∪
DCF). This model,meta-act(multi-round), is trained to
predict only meta-actions and we discard the CF reasoning
traces. The resultingmeta-act(multi-round) in Table 2
shows that simply repeating high-value samples based on
trajectory disagreement already yields a modest improve-
ment over the single-roundmeta-actbaseline. However,
CF-VLAbrings larger gains in trajectory error and IOU, in-
dicating that learning to edit meta-actions is more effective
than only reusing them as fixed labels.
4.4. Qualitative Results
Fig. 5 visualizes the counterfactual self-reflection loop of
CF-VLA in three representative scenarios. CF-VLA con-
sistently identifies when its initial intent is misaligned with
the scene and corrects it before trajectory generation. In
(A)Merging, the initial plan maintains speed and lane de-
spite construction barriers and a slow van ahead, trapping
the ego vehicle. The model opts for an early left lane
change with acceleration to avoid congestion. In (B)Turn-
ing Maneuver, the model identifies the stop sign and cross-
ing traffic and corrects a late right turn that causes hesita-
tion at the intersection, yielding a more decisive and effi-
cient maneuver. In (C)Vulnerable Road Users, the model
notices a crossing pedestrian from the telephoto view and
edits the dangerous actions to slow down and wait. These
cases show that CF-VLA’s self-reflection produces targeted,
scene-grounded corrections that improve safety, traffic effi-
ciency, and semantic consistency.
5. Conclusion
We introduced Counterfactual VLA (CF-VLA), a self-
reflective VLA framework that critiques and corrects its
own actions before execution. A rollout–filter–label coun-
terfactual pipeline allows CF-VLA to mine its own failure
cases and improve over multiple training rounds. Experi-
ments on large-scale driving datasets show consistent gains
in trajectory accuracy, safety, and reasoning quality, demon-
strating up to 17.6% lower trajectory error and 20.5% lower
collisions than non-reasoning baselines. The model demon-
strates adaptive thinking: it reasons more in difficult, high-
risk scenarios. CF-VLA thus demonstrates that counterfac-
tual self-reflection can effectively bridge reasoning and con-
trol, offering a general paradigm for autonomous driving
systems that learn to think before they act.
4029


--- Page 9 ---

References
[1] Abbas Abdolmaleki, Saminda Abeyruwan, Joshua Ainslie,
Jean-Baptiste Alayrac, Montserrat Gonzalez Arenas, Ash-
win Balakrishna, Nathan Batchelor, Alex Bewley, Jeff Bing-
ham, Michael Bloesch, et al. Gemini robotics 1.5: Push-
ing the frontier of generalist robots with advanced embod-
ied reasoning, thinking, and motion transfer.arXiv preprint
arXiv:2510.03342, 2025. 3
[2] Johan Bjorck, Fernando Casta ˜neda, Nikita Cherniadev,
Xingye Da, Runyu Ding, Linxi Fan, Yu Fang, Dieter Fox,
Fengyuan Hu, Spencer Huang, et al. Gr00t n1: An open
foundation model for generalist humanoid robots.arXiv
preprint arXiv:2503.14734, 2025. 1
[3] Kevin Black, Noah Brown, James Darpinian, Karan Dha-
balia, Danny Driess, Adnan Esmail, Michael Robert Equi,
Chelsea Finn, Niccolo Fusai, Manuel Y Galliker, et al.
pi {0.5}: a vision-language-action model with open-world
generalization. In9th Annual Conference on Robot Learn-
ing, 2025. 1, 2, 4
[4] Sijia Chen and Baochun Li. Toward adaptive reasoning in
large language models with thought rollback.arXiv preprint
arXiv:2412.19707, 2024. 3
[5] Xinyi Chen, Yilun Chen, Yanwei Fu, Ning Gao, Jiaya Jia,
Weiyang Jin, Hao Li, Yao Mu, Jiangmiao Pang, Yu Qiao,
et al. Internvla-m1: A spatially guided vision-language-
action framework for generalist robot policy.arXiv preprint
arXiv:2510.13778, 2025. 1
[6] Yuxin Chen, Jianglan Wei, Chenfeng Xu, Boyi Li,
Masayoshi Tomizuka, Andrea Bajcsy, and Ran Tian.
Reimagination with test-time observation interventions:
Distractor-robust world model predictions for visual model
predictive control.arXiv preprint arXiv:2506.16565, 2025.
2, 3
[7] An-Chieh Cheng, Yandong Ji, Zhaojing Yang, Xueyan Zou,
Jan Kautz, Erdem Biyik, Hongxu Yin, Sifei Liu, and Xiao-
long Wang. Navila: Legged robot vision-language-action
model for navigation. InRSS, 2025. 4
[8] Stephen Chung, Wenyu Du, and Jie Fu. Thinker: Learning to
think fast and slow.arXiv preprint arXiv:2505.21097, 2025.
3
[9] Seyed Kamyar Seyed Ghasemipour, Ayzaan Wahid,
Jonathan Tompson, Pannag Sanketi, and Igor Mordatch.
Self-improving embodied foundation models.arXiv preprint
arXiv:2509.15155, 2025. 3
[10] Catherine Glossop, William Chen, Arjun Bhorkar, Dhruv
Shah, and Sergey Levine. Cast: Counterfactual labels im-
prove instruction following in vision-language-action mod-
els.arXiv preprint arXiv:2508.13446, 2025. 3
[11] Chi-Pin Huang, Yueh-Hua Wu, Min-Hung Chen, Yu-
Chiang Frank Wang, and Fu-En Yang. Thinkact: Vision-
language-action reasoning via reinforced visual latent plan-
ning.arXiv preprint arXiv:2507.16815, 2025. 2, 3
[12] Bo Jiang, Shaoyu Chen, Qian Zhang, Wenyu Liu, and Xing-
gang Wang. Alphadrive: Unleashing the power of vlms in
autonomous driving via reinforcement learning and reason-
ing.arXiv preprint arXiv:2503.07608, 2025. 2
[13] Baicheng Li, Dong Wu, Zike Yan, Xinchen Liu, Zecui
Zeng, Lusong Li, and Hongbin Zha. Reflection-based
task adaptation for self-improving vla.arXiv preprint
arXiv:2510.12710, 2025. 3
[14] Fanqi Lin, Ruiqian Nai, Yingdong Hu, Jiacheng You, Jun-
ming Zhao, and Yang Gao. Onetwovla: A unified vision-
language-action model with adaptive reasoning.arXiv
preprint arXiv:2505.11917, 2025. 3, 7
[15] Zeyi Liu, Arpit Bahety, and Shuran Song. Reflect: Summa-
rizing robot experiences for failure explanation and correc-
tion.arXiv preprint arXiv:2306.15724, 2023. 3
[16] Yuechen Luo, Fang Li, Shaoqing Xu, Zhiyi Lai, Lei Yang,
Qimao Chen, Ziang Luo, Zixun Xie, Shengyin Jiang, Ji-
axin Liu, et al. Adathinkdrive: Adaptive thinking via rein-
forcement learning for autonomous driving.arXiv preprint
arXiv:2509.13769, 2025. 1, 3
[17] Cyrus Neary, Omar G Younis, Artur Kuramshin, Ozgur
Aslan, and Glen Berseth. Improving pre-trained vision-
language-action policies with model-based search.arXiv
preprint arXiv:2508.12211, 2025. 3
[18] NVIDIA, Yan Wang, Wenjie Luo, Junjie Bai, Yulong Cao,
Tong Che, Ke Chen, Yuxiao Chen, Jenna Diamond, Yi-
fan Ding, Wenhao Ding, Liang Feng, Greg Heinrich, Jack
Huang, Peter Karkus, Boyi Li, Pinyi Li, Tsung-Yi Lin, Don-
gran Liu, Ming-Yu Liu, Langechuan Liu, Zhijian Liu, Ja-
son Lu, Yunxiang Mao, Pavlo Molchanov, Lindsey Pavao,
Zhenghao Peng, Mike Ranzinger, Ed Schmerling, Shida
Shen, Yunfei Shi, Sarah Tariq, Ran Tian, Tilman Wekel,
Xinshuo Weng, Tianjun Xiao, Eric Yang, Xiaodong Yang,
Yurong You, Xiaohui Zeng, Wenyuan Zhang, Boris Ivanovic,
and Marco Pavone. Alpamayo-R1: Bridging reasoning and
action prediction for generalizable autonomous driving in the
long tail, 2025. 1, 2, 5
[19] Han Qi, Haocheng Yin, Aris Zhu, Yilun Du, and Heng Yang.
Strengthening generative robot policies through predictive
world modeling.arXiv preprint arXiv:2502.00622, 2025. 2
[20] Katrin Renz, Long Chen, Elahe Arani, and Oleg Sinavski.
Simlingo: Vision-only closed-loop autonomous driving with
language-action alignment. InConference on Computer Vi-
sion and Pattern Recognition (CVPR), 2025. 1, 2, 3
[21] Hao Shao, Yuxuan Hu, Letian Wang, Guanglu Song,
Steven L Waslander, Yu Liu, and Hongsheng Li. Lmdrive:
Closed-loop end-to-end driving with large language models.
InProceedings of the IEEE/CVF Conference on Computer
Vision and Pattern Recognition, pages 15120–15130, 2024.
2
[22] Gemini Robotics Team, Saminda Abeyruwan, Joshua
Ainslie, Jean-Baptiste Alayrac, Montserrat Gonzalez Are-
nas, Travis Armstrong, Ashwin Balakrishna, Robert Baruch,
Maria Bauza, Michiel Blokzijl, et al. Gemini robotics:
Bringing ai into the physical world.arXiv preprint
arXiv:2503.20020, 2025. 1, 2, 4
[23] Xiaoyu Tian, Junru Gu, Bailin Li, Yicheng Liu, Yang Wang,
Zhiyong Zhao, Kun Zhan, Peng Jia, XianPeng Lang, and
Hang Zhao. Drivevlm: The convergence of autonomous
driving and large vision-language models. InConference on
Robot Learning, pages 4698–4726. PMLR, 2025. 2, 4
4030


--- Page 10 ---

[24] Xiangqi Wang, Yue Huang, Yanbo Wang, Xiaonan Luo, Ke-
han Guo, Yujun Zhou, and Xiangliang Zhang. Adareasoner:
Adaptive reasoning enables more flexible thinking.arXiv
preprint arXiv:2505.17312, 2025. 3
[25] Siye Wu, Jian Xie, Yikai Zhang, Aili Chen, Kai Zhang, Yu
Su, and Yanghua Xiao. Arm: Adaptive reasoning model.
arXiv preprint arXiv:2505.20258, 2025. 3
[26] Yilin Wu, Ran Tian, Gokul Swamy, and Andrea Bajcsy.
From foresight to forethought: Vlm-in-the-loop policy steer-
ing via latent alignment.arXiv preprint arXiv:2502.01828,
2025. 2, 3
[27] Zhenhua Xu, Yujia Zhang, Enze Xie, Zhen Zhao, Yong Guo,
Kwan-Yee K Wong, Zhenguo Li, and Hengshuang Zhao.
Drivegpt4: Interpretable end-to-end autonomous driving via
large language model.IEEE Robotics and Automation Let-
ters, 2024. 2
[28] Zishun Yu, Tengyu Xu, Di Jin, Karthik Abinav Sankarara-
man, Yun He, Wenxuan Zhou, Zhouhao Zeng, Eryk He-
lenowski, Chen Zhu, Sinong Wang, et al. Think smarter not
harder: Adaptive reasoning with inference aware optimiza-
tion.arXiv preprint arXiv:2501.17974, 2025. 3
[29] Zizheng Zhan, Ken Deng, Huaixi Tang, Wen Xiang, Kun
Wu, Weihao Li, Wenqiang Zhu, Jingxuan Xu, Lecheng
Huang, Zongxian Feng, et al. Kat-v1: Kwai-autothink tech-
nical report.arXiv preprint arXiv:2507.08297, 2025.
[30] Jiajie Zhang, Nianyi Lin, Lei Hou, Ling Feng, and Juanzi
Li. Adaptthink: Reasoning models can learn when to think.
arXiv preprint arXiv:2505.13417, 2025. 3
[31] Xingcheng Zhou, Xuyuan Han, Feng Yang, Yunpu Ma, and
Alois C Knoll. OpenDriveVLA: Towards end-to-end au-
tonomous driving with large vision language action model.
arXiv preprint arXiv:2503.23463, 2025. 2
[32] Zewei Zhou, Tianhui Cai, Seth Z Zhao, Yun Zhang, Zhiyu
Huang, Bolei Zhou, and Jiaqi Ma. Autovla: A vision-
language-action model for end-to-end autonomous driving
with adaptive reasoning and reinforcement fine-tuning.arXiv
preprint arXiv:2506.13757, 2025. 2, 4
4031
