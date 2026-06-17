---
sources: [summaries/adversarial-collaboration-theory-building-f35d4c52.md]
brief: A process for comparing competing theories using evidence and experiments.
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

# Theory Adjudication

Theory adjudication is the process of comparing competing explanations or models to determine which best accounts for the available evidence. It is common in science, where multiple theories may explain the same observations, but it becomes especially important when evidence is incomplete, noisy, or distributed across different tasks and experimental setups.

## What it involves

At a high level, theory adjudication asks:

- Which theory explains the data best?
- What evidence would distinguish between rival theories?
- How should experiments be chosen to reduce uncertainty?
- When is one theory supported strongly enough to prefer over others?

This makes theory adjudication more than simple model selection. It often requires reasoning about both the theories themselves and the experiments needed to test them.

## In cognitive science

In cognitive science, theory adjudication is often difficult because theories are evaluated through narrow paradigms or local model comparisons. A theory may fit one task well but fail to generalize across others. As a result, adjudication ideally integrates:

- multiple tasks
- multiple model realizations
- robust experimental design
- comparative evaluation under uncertainty

The document [[summaries/adversarial-collaboration-theory-building-f35d4c52]] presents an automated adversarial collaboration framework that directly addresses this problem. It combines [[concepts/program-synthesis]], LLM-based theory agents, and information-theoretic experimental design to adjudicate among competing theories even when the models and experiments must be discovered during the process.

## Why it matters

Theory adjudication matters because scientific progress depends not only on proposing theories, but also on reliably deciding among them. A strong adjudication process can:

- reveal which theory is most plausible
- identify discriminating experiments
- expose weaknesses in current paradigms
- encourage broader, more general explanations

This is especially relevant in domains where theories are formal, executable, or compositional, and where automated search can help explore a larger hypothesis space.

## Related ideas

Theory adjudication is closely connected to:

- [[concepts/compositional-reasoning]]
- [[concepts/symbolic-reasoning]]
- [[concepts/program-synthesis]]
- [[symbolic + LLM hybrids]]
- [[experimental design]]
- [[automated adversarial collaboration]]

## Practical framing

A useful way to think about theory adjudication is as a loop:

1. generate or represent candidate theories
2. identify what each theory predicts
3. design tests that separate them
4. collect or simulate evidence
5. update confidence in each theory
6. repeat until the most supported theory emerges

This loop can be manual in traditional science, or automated in modern hybrid systems that combine reasoning, search, and experiment generation.

## Summary

Theory adjudication is the structured comparison of competing explanations using evidence and discriminating tests. In the context of cognitive science, it supports moving beyond narrow benchmark comparisons toward broader, closed-loop evaluation of theories.