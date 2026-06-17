---
sources: [summaries/2604-12229-hintmr-eliciting-stronger-mathematical-reasoning-in-small-language-models.md, summaries/closed-loop-reading-heuristics.md, summaries/recovla-reward-compilation.md, summaries/blue-driving-vla.md]
brief: Routing with a frozen backbone using internal signals to choose behavior or compute
# focusopia graphify managed start
focusopia_clusters:
  - kgc-2026-06-10-2056
focusopia_cluster_tags:
  - focusopia/cluster/frozen-backbone-routing-2056
focusopia_graph_run: manual-scholar-digest-2026-06-15
# focusopia graphify managed end
tags:
  - focusopia/cluster/frozen-backbone-routing-2056
---

# Frozen-Backbone Routing

## Definition
Frozen-backbone routing is a design pattern in which a pretrained model’s backbone remains fixed while a lightweight router, gate, or prompt policy decides how each input should be handled. Rather than fine-tuning the full network, the system reads internal signals from the frozen backbone to choose among behaviors, heads, prompts, or computation paths.

This pattern appears in both selective-compute systems like [[summaries/blue-driving-vla]] and trace-interpretation systems like [[summaries/closed-loop-reading-heuristics]], where a fixed model is paired with a small adaptation layer or prompt rule that determines when and how the backbone’s capabilities should be used.

## Core Idea
The goal is to add selectivity and efficiency without changing the base model. A frozen backbone often already encodes useful latent information about task context, uncertainty, or when a special capability is needed. A small router can then decide:

- whether to invoke an expensive module,
- whether to use an alternate prediction path,
- whether to attach a prompt heuristic,
- or whether to skip extra computation entirely.

This keeps adaptation cheap, reduces risk to the backbone, and can improve inference efficiency or task performance.

## How It Works
A frozen-backbone routing system usually follows a pattern like this:

1. Run the input through a pretrained backbone without updating its weights.
2. Read hidden states, latent features, or outputs from the backbone.
3. Use a small learned gate, classifier, or distilled rule to decide the route.
4. Execute the selected branch, head, prompt, or behavior.

The routing decision can be made from learned internal features, from a distilled natural-language heuristic, or from both. In this sense, routing is not just a structural optimization; it can also be an interpretation mechanism.

## In BLUE
In [[summaries/blue-driving-vla]], BLUE applies frozen-backbone routing to autonomous driving vision-language-action systems. The method:

1. freezes the VLA backbone,
2. reads the backbone’s hidden states,
3. trains a small gate on top of those states,
4. and uses the gate to decide per frame whether language generation should be activated or whether the system should predict actions directly.

This is notable because the routing decision is made from learned internal features rather than extra human annotations or a full model redesign.

BLUE shows that a pretrained [[concepts/vision-language-action-models|vision-language-action model]] can already contain enough information to decide when language is useful. That makes the router a form of [[concepts/selective-computation]] driven by frozen representations.

## In Closed-Loop Reading Heuristics
[[summaries/closed-loop-reading-heuristics]] uses a related pattern, but at the level of trace interpretation rather than branch selection. The paper studies [[concepts/embodied-trace-reasoning]] in Exploratory Manipulation Trace QA (EMT-QA), where a model must read synchronized video and proprioception from an exploratory manipulation trace and infer the minimal-success action chain implied by a latent precondition.

Its key contribution is **Closed-Loop Trace Distillation**:

- a per-task coding agent inspects labeled training traces,
- the agent distills a one-line natural-language **Distilled Reading Heuristic (DRH)**,
- and at inference a frozen VLM receives the raw trace plus the DRH as a prompt entry.

This is another frozen-backbone routing pattern in spirit: the backbone stays fixed, and the system uses an externalized heuristic to route interpretation toward the correct reading of the evidence. Instead of routing between computation branches, the heuristic routes attention toward the salient precondition revealed by the failed action.

Across three simulator tasks and two real-robot tasks, the DRH improves chain accuracy by **+0.38 to +0.47** over the best raw-modality baseline. The same DRH also serves as the sole specification for one-shot programmatic classifiers, showing that the distilled rule is not merely explanatory but operational.

## Why the Backbone Stays Frozen
Freezing the backbone offers several benefits:

- preserves the pretrained model’s general capabilities,
- avoids expensive full-model retraining,
- reduces the amount of task-specific data needed,
- and isolates adaptation to a small, controllable module or prompt rule.

In BLUE, this helps show that the backbone already encodes information about when language will be useful. In [[summaries/closed-loop-reading-heuristics]], freezing the VLM lets the system rely on a distilled reading heuristic instead of re-learning the full trace-reading strategy.

## Key Properties
Frozen-backbone routing typically has these traits:

- **Minimal parameter overhead**: the router or heuristic is tiny compared with the backbone.
- **Per-input or per-frame decisions**: routing can vary dynamically across time or samples.
- **Selective compute**: costly behavior is only activated when useful.
- **Modular adaptation**: the original model remains unchanged.
- **Inference efficiency**: unnecessary branches can be skipped.
- **Interpretation guidance**: the route can be encoded as a learned gate or as a distilled natural-language heuristic.

## Relationship to BLUE and EMT-QA
BLUE provides a concrete example of frozen-backbone routing for [[concepts/vision-language-action-models]] in [[concepts/autonomous-driving]]. Its gate uses frozen hidden states to decide when language should be used. The paper reports that this selective routing improves both efficiency and performance, showing that language is only helpful on a small fraction of routes but can matter greatly on those routes.

[[summaries/closed-loop-reading-heuristics]] extends the broader idea into exploratory manipulation and QA over traces. There, the frozen backbone is guided by a distilled reading heuristic rather than a learned gate, but the underlying pattern is similar: preserve the backbone, and use a small routing mechanism to decide how to interpret or act on the input.

That makes both papers examples of [[concepts/selective-computation]], [[concepts/efficient-inference]], and model adaptation driven by internal backbone representations or distilled rules.

## Related Concepts
- [[concepts/selective-computation]]
- [[concepts/efficient-inference]]
- [[concepts/vision-language-action-models]]
- [[concepts/language-in-vla]]
- [[concepts/autonomous-driving]]
- [[concepts/embodied-trace-reasoning]]
- [[concepts/closed-loop-distillation]]
- [[summaries/blue-driving-vla]]
- [[summaries/closed-loop-reading-heuristics]]

## Practical Implication
Frozen-backbone routing is useful when a pretrained model already knows enough to decide when extra computation is worthwhile. Instead of always paying the cost of every capability, the system learns to spend compute only where it matters most, or to attach a concise heuristic that steers interpretation toward the right latent evidence.

See also: [[summaries/recovla-reward-compilation]]

See also: [[summaries/2604-12229-hintmr-eliciting-stronger-mathematical-reasoning-in-small-language-models]]