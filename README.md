# Meme Tournament App

A decentralized meme tournament application built with Next.js, featuring wallet-based eligibility, meme creation, and voting system.

## Features

- 🔗 **MetaMask Wallet Integration**: Connect your wallet to participate
- ✅ **Eligible Wallet Check**: Only authorized wallets can create memes
- 🎨 **Meme Creation**: Upload images and create memes (1 per wallet)
- 🗳️ **Voting System**: Vote for memes (2 votes per meme per wallet)
- 📱 **Responsive Design**: Modern UI that works on all devices
- 🚀 **Vercel Ready**: Easy deployment to Vercel

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Web3**: Ethers.js for wallet integration
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- MetaMask browser extension

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd meme-tournament
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Configuration

### Eligible Wallets

Edit `data/eligible.json` to add wallet addresses that can create memes:

```json
{
  "eligibleWallets": [
    "0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6",
    "0x1234567890123456789012345678901234567890"
  ]
}
```

### Data Storage

- `data/eligible.json`: List of eligible wallet addresses
- `data/meme.json`: Meme submissions and voting data

## Usage

### For Users

1. **Connect Wallet**: Click "Connect MetaMask" to link your wallet
2. **Check Eligibility**: The app will verify if your wallet is eligible
3. **Create Meme** (if eligible): Upload an image and create your meme
4. **Vote**: Browse the gallery and vote for your favorite memes (2 votes per meme)

### For Administrators

1. **Add Eligible Wallets**: Edit `data/eligible.json` to add wallet addresses
2. **Monitor Submissions**: Check `data/meme.json` for meme submissions
3. **Track Votes**: View voting data in the same file

## API Endpoints

- `POST /api/check-eligibility`: Check if wallet is eligible
- `GET /api/memes`: Get all memes
- `POST /api/create-meme`: Create a new meme
- `POST /api/vote-meme`: Vote for a meme
- `GET /api/user-votes`: Get user's voting history

## Deployment to Vercel

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with the following settings:
   - Framework: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`

## File Structure

```
├── app/
│   ├── components/
│   │   ├── WalletConnect.tsx
│   │   ├── CreateMeme.tsx
│   │   └── MemeGallery.tsx
│   ├── api/
│   │   ├── check-eligibility/
│   │   ├── memes/
│   │   ├── create-meme/
│   │   ├── vote-meme/
│   │   └── user-votes/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── data/
│   ├── eligible.json
│   └── meme.json
├── package.json
├── tailwind.config.js
├── next.config.js
├── tsconfig.json
└── vercel.json
```

## Features in Detail

### Wallet Integration
- Uses Ethers.js for MetaMask integration
- Validates wallet addresses
- Checks eligibility against JSON data

### Meme Creation
- Image upload with preview
- Title and description fields
- One meme per eligible wallet
- Base64 image storage

### Voting System
- Two votes per meme per wallet
- Real-time vote counting
- User vote tracking

### Data Management
- JSON-based storage for simplicity
- File-based data persistence
- No database required

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please open an issue on GitHub or contact the development team. 