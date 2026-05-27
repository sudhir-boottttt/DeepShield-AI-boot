import argparse
from pathlib import Path

import torch
from torch import nn, optim
from torch.utils.data import DataLoader, Dataset


class FeatureSequenceDataset(Dataset):
    def __init__(self, root: str):
        self.files = list(Path(root).glob("**/*.pt"))

    def __len__(self):
        return len(self.files)

    def __getitem__(self, index):
        item = torch.load(self.files[index], map_location="cpu")
        return item["features"].float(), torch.tensor(item["label"]).long()


class TemporalLSTM(nn.Module):
    def __init__(self, feature_dim=1280, hidden_dim=256):
        super().__init__()
        self.lstm = nn.LSTM(feature_dim, hidden_dim, batch_first=True, bidirectional=True)
        self.head = nn.Sequential(nn.LayerNorm(hidden_dim * 2), nn.Dropout(0.3), nn.Linear(hidden_dim * 2, 2))

    def forward(self, x):
        out, _ = self.lstm(x)
        return self.head(out[:, -1])


def main():
    parser = argparse.ArgumentParser(description="Train LSTM temporal classifier on extracted frame features")
    parser.add_argument("--features-dir", required=True)
    parser.add_argument("--epochs", type=int, default=12)
    parser.add_argument("--out", default="artifacts/lstm_temporal.pt")
    args = parser.parse_args()

    device = "cuda" if torch.cuda.is_available() else "cpu"
    loader = DataLoader(FeatureSequenceDataset(args.features_dir), batch_size=8, shuffle=True)
    model = TemporalLSTM().to(device)
    criterion = nn.CrossEntropyLoss()
    optimizer = optim.AdamW(model.parameters(), lr=1e-4)

    for epoch in range(args.epochs):
        total_loss = 0.0
        for features, labels in loader:
            features, labels = features.to(device), labels.to(device)
            optimizer.zero_grad()
            loss = criterion(model(features), labels)
            loss.backward()
            optimizer.step()
            total_loss += loss.item()
        print(f"epoch={epoch + 1} loss={total_loss / max(len(loader), 1):.4f}")

    Path(args.out).parent.mkdir(parents=True, exist_ok=True)
    torch.save(model.state_dict(), args.out)


if __name__ == "__main__":
    main()
