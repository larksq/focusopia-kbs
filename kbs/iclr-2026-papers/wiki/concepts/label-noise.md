---
sources: [summaries/0046 - Resurfacing the Instance-only Dependent Label Noise Model through Loss Correction.md]
brief: Corruption in training labels that degrades supervised learning
---

# Label Noise

Label noise refers to errors or corruption in the target labels used for supervised learning. Instead of reflecting the true class, a label may be flipped, missing, ambiguous, or otherwise distorted by annotation mistakes, sensor issues, or other data-generation effects. Because supervised models optimize against the provided labels, noisy targets can mislead training and reduce both accuracy and calibration.

## Why it matters

Label noise is a core challenge in machine learning because it creates a mismatch between the **observed training signal** and the **true underlying target**. When noise is present, standard empirical risk minimization may fit corrupted labels rather than the real task. This makes robust learning methods important for domains where annotation is expensive or unreliable.

## Common perspectives on label noise

Label noise can be modeled in several ways:

- **Class-conditional noise**: the corruption depends mainly on the true class.
- **Instance-dependent noise**: the corruption depends on the specific input example.
- **Instance-only dependent noise**: a lighter-weight instance-aware formulation that can avoid estimating a full transition matrix.
- **Symmetric noise**: labels are flipped uniformly at random.

These variants differ in realism, complexity, and the assumptions needed for correction or recovery.

## Relationship to loss correction

A major strategy for handling label noise is **loss correction**. The idea is to adjust the training objective so that optimizing on noisy labels becomes closer to optimizing the clean-label objective. This often relies on knowing or estimating how labels are corrupted.

The paper [[summaries/0046 - Resurfacing the Instance-only Dependent Label Noise Model through Loss Correction]] is a useful example of this approach. It shows that an **instance-only dependent noise model** can be resurfaced through loss correction so that the **empirical noisy risk** is connected to the **true clean risk**. The work also emphasizes that only a **single transition value per instance** may need to be estimated, rather than a full matrix, making the approach more practical.

## Key ideas connected to label noise

- **[[concepts/loss-correction]]** — modifying the objective to account for noisy labels.
- **[[concepts/instance-dependence]]** — corruption patterns that vary by input example.
- **[[concepts/risk-equivalence]]** — conditions under which noisy-risk optimization matches clean-risk optimization.
- **[[concepts/classification-calibration]]** — loss properties that preserve correct classification behavior under correction.

## Practical implications

Handling label noise can improve training stability, reduce overfitting to annotation errors, and make models more reliable in real-world datasets such as image, audio, and tabular data. Methods that preserve standard training pipelines are especially valuable because they can often be added without redesigning the model architecture.

## In short

Label noise is the problem of corrupted supervision. Robust methods, especially loss-correction approaches, aim to recover useful learning signals from imperfect labels while keeping optimization aligned with the clean task.