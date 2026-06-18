---
sources: [summaries/0021 - Fairness via Independence - A General Regularization Framework for Machine Learning.md, summaries/0012 - PoinnCARE - Hyperbolic Multi-Modal Learning for Enzyme Classification.md, summaries/0004 - Quadratic Direct Forecast for Training Multi-Step Time-Series Forecast Models.md]
brief: Dependence structure among labels that the model should learn explicitly.
---

# Label Correlation

**Label correlation** is the dependence structure among target outputs, where one label carries information about another instead of being fully independent.

In forecasting, label correlation is especially important in **multi-step prediction**: future time steps are often related to each other, so treating every step as an isolated target can produce a biased or incomplete training objective.

The same idea also appears in **hierarchical classification** and other structured prediction settings. When labels are organized in a taxonomy or ontology, predicting one label can imply constraints or probabilities for related labels. In those cases, the model should not treat targets as independent classes.

## Why it matters

Many standard losses, including plain mean squared error, implicitly assume that each prediction step is independent and equally weighted. That assumption can be too simple when:

- nearby future steps move together,
- seasonal or trend patterns span multiple horizons,
- some forecast horizons are naturally more informative than others,
- labels are arranged in a hierarchy, so parent-child or sibling relations matter.

When label correlation is ignored, the model may learn a loss that does not match the true structure of the task.

## In the source papers

In [[summaries/0004 - Quadratic Direct Forecast for Training Multi-Step Time-Series Forecast Models]], label correlation is one of the two central problems the authors identify in existing training objectives for multi-step forecasting.

The paper argues that:

- future labels are not independent,
- the training objective should reflect correlations across horizons,
- a **quadratic-form weighted loss** can encode these dependencies.

Their proposed Quadratic Direct Forecast (QDF) method uses the **off-diagonal elements** of a weighting matrix to represent label correlation. This allows the loss to account for interactions between different future steps rather than only scoring each step separately.

In [[summaries/0012 - PoinnCARE - Hyperbolic Multi-Modal Learning for Enzyme Classification]], label correlation appears in a different form: the EC label space is hierarchical, so enzyme classes are not flat and independent. The paper uses **hyperbolic space** to preserve the intrinsic hierarchy of the EC system, which is a geometric way to model correlation among labels in structured biological classification.

That paper’s key insight is that label correlation can be encoded not only in a loss matrix, but also in the **representation space** itself. By learning enzyme embeddings from sequences, structures, and active sites in hyperbolic space, the model can better respect relationships among EC labels while improving prediction.

## Practical interpretation

A correlated-label view changes how we think about prediction tasks:

- the target at horizon `t+1` may help shape the objective for horizon `t+2`,
- related enzyme classes may inform each other during classification,
- the model can be trained to respect relationships among outputs,
- the loss or embedding geometry becomes structured instead of treating each label as isolated.

This is especially useful when the target space has either:

- **temporal structure**, as in multi-step forecasting, or
- **hierarchical structure**, as in enzyme commission (EC) classification.

## Related concepts

- [[concepts/loss-design]]
- [[concepts/task-weighting]]
- [[concepts/multi-step-prediction]]
- [[concepts/time-series-forecasting]]
- [[concepts/hierarchical-classification]]
- [[concepts/hyperbolic-embedding]]
- [[concepts/multi-modal-learning]]
- [[concepts/enzyme-representation-learning]]

## See also

- [[summaries/0004 - Quadratic Direct Forecast for Training Multi-Step Time-Series Forecast Models]]
- [[summaries/0012 - PoinnCARE - Hyperbolic Multi-Modal Learning for Enzyme Classification]]

See also: [[summaries/0021 - Fairness via Independence - A General Regularization Framework for Machine Learning]]