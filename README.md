# Interactive Digit Classifier

A real-time digit recognition web application that uses machine learning to classify handwritten digits drawn by users. Built with TensorFlow.js and D3.js for visualization.

## 🎯 Features

- **Real-time Drawing**: Interactive 28x28 pixel canvas for drawing digits
- **Live Predictions**: Instant AI predictions as you draw
- **Confidence Visualization**: Bar chart showing prediction confidence for all digits (0-9)
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean, intuitive interface with smooth animations

## 🚀 Live Demo

**[Try it live!](https://interactive-digit-classifier.onrender.com)**

Draw digits on the canvas and watch the AI model predict them in real-time with confidence scores.

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Machine Learning**: TensorFlow.js
- **Data Visualization**: D3.js
- **Styling**: Custom CSS with Inter font
- **Model**: Pre-trained MNIST neural network

## 📁 Project Structure

```
mnist-draw/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # Styling and responsive design
├── js/
│   └── script.js       # Main application logic
├── model/
│   ├── model.json      # TensorFlow.js model architecture
│   └── group1-shard1of1.bin  # Model weights
└── README.md           # This file
```

## 🏃‍♂️ Quick Start

1. **Clone or Download** the project files
2. **Open** `index.html` in a modern web browser
3. **Wait** for the AI model to load (you'll see a loading spinner)
4. **Start drawing** digits on the canvas
5. **Watch** real-time predictions and confidence scores

## 🎨 How to Use

1. **Drawing**: Click and drag on the canvas to draw digits
2. **Clear**: Use the "Clear Canvas" button to start over
3. **Predictions**: The AI will show predictions in real-time as you draw
4. **Confidence**: The bar chart displays confidence scores for all digits (0-9)

## 🔧 Technical Details

### Drawing System
- 28x28 pixel grid matching MNIST dataset format
- Smooth brush with multiple pixel weights for natural drawing
- Real-time pixel data processing

### AI Model
- Pre-trained convolutional neural network
- Trained on the MNIST dataset
- Optimized for web deployment with TensorFlow.js

### Visualization
- D3.js bar chart showing prediction confidence
- Smooth transitions and hover effects
- Responsive design for different screen sizes

## 🌐 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Mobile Support

The application is fully responsive and works on mobile devices:
- Touch drawing support
- Optimized layout for small screens
- Touch-friendly controls

## 🤝 Contributing

Feel free to contribute to this project by:
- Reporting bugs
- Suggesting new features
- Improving the UI/UX
- Optimizing performance

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Made with 💕 by [hksamm](https://github.com/Htet-Kaung-San)

## 🙏 Acknowledgments

- MNIST dataset creators
- TensorFlow.js team
- D3.js community
- Inter font designers

---

**Note**: The AI model requires an internet connection to load initially, but predictions work offline once loaded.
