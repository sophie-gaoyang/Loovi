# Eval Harness

Validation, quality checks, and stage gates.

Evaluation should combine:

- Schema validators.
- Deterministic media checks.
- LLM-as-judge qualitative scoring.
- Human approval gates.

Pipeline stages should advance only when required gates pass or are explicitly waived with a reason.

