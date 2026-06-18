---
doc_type: short
full_text: sources/0046 - Resurfacing the Instance-only Dependent Label Noise Model through Loss Correction.md
---

# Resurfacing the Instance-only Dependent Label Noise Model through Loss Correction

- **Source type:** Accepted ICLR 2026 poster paper
- **Paper title:** Resurfacing the Instance-only Dependent Label Noise Model through Loss Correction
- **OpenReview:** https://openreview.net/forum?id=tuvkrivvbG
- **PDF:** https://openreview.net/pdf/cd1d5508771b53ddfc5ee31b76de1dbff4ec5e6e.pdf
- **Authors:** Mustafa Enes Aydın, Maarten De Vos, Alexander Bertrand
- **Primary area:** Unsupervised, self-supervised, semi-supervised, and supervised representation learning
- **Keywords:** [[concepts/label-noise]], [[concepts/loss-correction]], [[concepts/instance-dependence]], [[concepts/risk-equivalence]]

## Summary

This paper revisits the **instance-only dependent label noise model** for binary classification and shows how it can be made practical through **loss correction**. The central idea is that a carefully designed instance-aware correction connects **empirical noisy risk minimization** to **true clean risk minimization**, as long as the underlying loss is **classification calibrated** such as cross-entropy.

The work argues that modeling noise as **instance-dependent** but not requiring a full transition matrix is both conceptually simpler and computationally efficient. Instead of estimating a label-noise matrix, the method estimates a **single transition value per instance**, which makes the approach more flexible and easier to scale.

## Key contribution

The main contribution is a **risk-equivalence framework** that resurfaces the instance-only dependent noise model via corrected losses. Under this formulation, learning on noisy labels can be aligned with the clean-label objective without changing the learner itself, provided the loss satisfies calibration requirements.

## Main ideas

### 1. Instance-only dependent noise model

The paper focuses on a label-noise setting where the corruption process depends on the input instance. This is a stronger and more realistic assumption than class-conditional noise, while still being more manageable than full transition-matrix modeling.

### 2. Loss correction as the bridge

The proposed correction scheme modifies the loss so that optimizing noisy data becomes equivalent, in expectation, to optimizing the clean risk. This makes the method compatible with standard training pipelines.

### 3. Efficient transition-rate estimation

Rather than estimating a large matrix of corruption probabilities, the method estimates **one transition rate per example**. The authors emphasize that this can be done in several computationally efficient ways.

### 4. Broad empirical validation

Experiments are reported across multiple domains:
- image data
- audio data
- tabular data

The method is also evaluated with different learners:
- neural networks
- gradient-boosted machines

These results support the claim that the approach generalizes across both data modality and model family.

## Findings

- Instance-only dependent noise is a viable and useful abstraction for noisy-label learning.
- Loss correction can restore a principled link between noisy training and clean objective optimization.
- The method is compatible with widely used classification-calibrated losses.
- Practical estimation of instance-level transition rates makes the approach efficient and adaptable.
- Empirical results suggest strong generalization across diverse datasets and learners.

## Why it matters

This paper is important for **learning with noisy labels** because it offers a way to handle realistic, instance-dependent corruption without the complexity of full noise-matrix estimation. It also reinforces the broader idea that **objective correction** can preserve standard model training workflows while improving robustness.

## Related concepts

- [[concepts/label-noise]] — learning from corrupted labels and noise-robust training
- [[concepts/loss-correction]] — adjusting objectives to account for label corruption
- [[concepts/instance-dependence]] — noise or difficulty that varies by example
- [[concepts/risk-equivalence]] — aligning noisy-risk optimization with clean-risk optimization
- [[concepts/classification-calibration]] — losses whose minimizers correspond to correct classification behavior

## Source links

- OpenReview: https://openreview.net/forum?id=tuvkrivvbG
- PDF: https://openreview.net/pdf/cd1d5508771b53ddfc5ee31b76de1dbff4ec5e6e.pdf

## Related Concepts
- [[concepts/loss-design]]
- [[concepts/uncertainty-quantification]]
- [[concepts/stochastic-optimization]]
- [[concepts/transfer-learning]]
