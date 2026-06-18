---
sources: [summaries/0046 - Resurfacing the Instance-only Dependent Label Noise Model through Loss Correction.md]
brief: Adjusting the loss to correct for label noise during training.
---

# Loss Correction

**Loss correction** is a strategy for making learning from noisy labels behave more like learning from clean labels by modifying the training objective. Instead of changing the model or discarding corrupted data, the method changes how each example contributes to the loss so that optimizing on noisy data better matches the desired clean-risk objective.

## Core idea

In standard supervised learning, a model minimizes empirical risk computed from observed labels. When labels are corrupted, that empirical risk may no longer reflect the true target risk. Loss correction addresses this mismatch by transforming the loss or reweighting contributions so that the optimization target becomes aligned with the underlying clean-label problem.

A key motivation is that, under suitable assumptions, a corrected loss can preserve the same optimal decision rule as training on clean data. This is especially useful in [[concepts/label-noise]] settings where annotation corruption is unavoidable.

## How it works

Loss correction usually relies on some estimate of the noise process, such as transition probabilities between clean and noisy labels. Once the corruption behavior is known or estimated, the loss can be adjusted to compensate for the expected effect of noise.

Common goals of loss correction include:

- recovering the clean-risk objective from noisy observations
- preserving classification performance under label corruption
- avoiding the need to manually relabel or remove noisy examples
- keeping the training pipeline compatible with standard models and optimizers

## Connection to the source paper

The paper [[summaries/0046 - Resurfacing the Instance-only Dependent Label Noise Model through Loss Correction]] presents loss correction as the mechanism that revives an **instance-only dependent label noise model**. Its main claim is that an **instance-aware loss correction** can bridge **empirical noisy risk minimization** and **true clean risk minimization** when the base loss is classification calibrated.

That paper emphasizes several important aspects of loss correction:

- it can work with a single transition value per instance rather than a full noise matrix
- it supports flexible and computationally efficient estimation of corruption rates
- it applies across different domains such as image, audio, and tabular data
- it is compatible with learners like neural networks and gradient-boosted machines

## Key properties

### Risk alignment
Loss correction is designed to restore a form of [[concepts/risk-equivalence]] between noisy training and clean training.

### Dependence on noise estimates
The quality of the correction depends on how well the label-noise process is estimated.

### Compatibility with calibrated losses
The source paper highlights that classification-calibrated losses, such as cross-entropy, are especially suitable because they preserve the link between corrected risk minimization and correct classification behavior.

### Instance-level flexibility
Rather than assuming a global or class-conditional corruption structure, loss correction can be made instance-specific, which better matches realistic label-noise patterns.

## Why it matters

Loss correction is one of the most practical ways to handle noisy labels because it preserves existing model architectures and training loops while addressing the bias introduced by corruption. It is a central technique in robust learning, weak supervision, and noisy-label research.

## Related concepts

- [[concepts/label-noise]] — learning when observed labels are corrupted
- [[concepts/instance-dependence]] — corruption varies across examples
- [[concepts/risk-equivalence]] — matching noisy and clean optimization objectives
- [[concepts/classification-calibration]] — losses whose optima support correct classification

## See also

- [[summaries/0046 - Resurfacing the Instance-only Dependent Label Noise Model through Loss Correction]]