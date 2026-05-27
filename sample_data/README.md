# Sample Data

Place small test images in `sample_data/images` and short videos in `sample_data/videos`.

For evaluation demos:

```bash
python scripts/create_sample_predictions.py
python ml/evaluation/evaluate_models.py --predictions sample_data/predictions.json
```
