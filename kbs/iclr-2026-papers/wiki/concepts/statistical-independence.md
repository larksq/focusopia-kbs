---
sources: [summaries/0021 - Fairness via Independence - A General Regularization Framework for Machine Learning.md]
brief: A condition where two variables carry no information about each other.
---

# Statistical Independence

## Overview
Statistical independence means that knowing one variable does not change what we can infer about another. In probabilistic terms, two variables are independent when their joint behavior factorizes into the product of their marginals. In machine learning, this idea is often used as a fairness target: if predictions are independent of sensitive attributes, the model is less likely to encode demographic bias.

## Why It Matters
Statistical independence is a useful abstraction because it turns a fairness goal into a measurable dependence-reduction problem. Rather than relying only on task-specific fairness definitions, a model can be regularized so that its outputs reveal as little as possible about protected attributes.

This perspective is central to [[summaries/0021 - Fairness via Independence - A General Regularization Framework for Machine Learning]], which frames fairness as encouraging independence between predictions and sensitive features.

## In the Source Document
The paper summarized in [[summaries/0021 - Fairness via Independence - A General Regularization Framework for Machine Learning]] proposes a general, model-agnostic regularization framework that promotes fairness by reducing dependence between predictions and sensitive attributes. Its main claim is that fairness can be improved by pushing the predictor toward statistical independence from sensitive information.

Key points from the paper:
- Fairness can be expressed as a desire for independence between outputs and sensitive features.
- A general regularizer can be attached to different models without redesigning the fairness objective for each task.
- The method uses [[concepts/cauchy-schwarz-divergence]] as a principled dependence measure.
- Empirical results show improved fairness metrics while preserving competitive accuracy.

## Relationship to Fairness
Statistical independence is closely related to [[concepts/fairness-in-machine-learning]] and [[concepts/bias-mitigation]]. If model predictions are independent of sensitive attributes, then outcomes are less likely to systematically differ across demographic groups. However, independence is a strong condition, and in practice it may trade off with predictive performance or task relevance.

## Practical Interpretation
In applied settings, independence-based fairness methods usually try to:
- reduce correlation between predictions and protected attributes
- minimize mutual information or related dependence scores
- enforce fairness through regularization during training

The advantage is generality. The challenge is choosing a dependence measure that is stable, principled, and effective across datasets.

## Related Concepts
- [[concepts/fairness-in-machine-learning]]
- [[concepts/bias-mitigation]]
- [[concepts/dependence-measures]]
- [[concepts/cauchy-schwarz-divergence]]
- [[concepts/statistical-dependence]]

## See Also
- [[summaries/0021 - Fairness via Independence - A General Regularization Framework for Machine Learning]]