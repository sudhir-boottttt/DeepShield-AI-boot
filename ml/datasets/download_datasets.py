import argparse
from pathlib import Path


DATASETS = {
    "faceforensics": "https://github.com/ondyari/FaceForensics",
    "celebdf": "https://github.com/yuezunli/celeb-deepfakeforensics",
    "dfdc": "https://www.kaggle.com/c/deepfake-detection-challenge/data",
}


def main():
    parser = argparse.ArgumentParser(description="Dataset acquisition helper")
    parser.add_argument("--dataset", choices=DATASETS.keys(), required=True)
    parser.add_argument("--out", default="data/raw")
    args = parser.parse_args()
    Path(args.out).mkdir(parents=True, exist_ok=True)
    print(f"Dataset: {args.dataset}")
    print(f"Reference: {DATASETS[args.dataset]}")
    print("Many deepfake datasets require signed terms or Kaggle credentials.")
    print("After download, normalize into data/processed/{train,val,test}/{real,fake}.")


if __name__ == "__main__":
    main()
