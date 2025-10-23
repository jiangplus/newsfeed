# TechNews - Beautiful Hacker News Clone

A beautiful, lean, and modern news reader inspired by Hacker News. Built with pure HTML, CSS, and JavaScript for optimal performance.

## Features

✨ **Beautiful UI**
- Modern gradient design with smooth animations
- Clean, minimalist card-based layout
- Responsive design that works on all devices
- Smooth hover effects and transitions

🚀 **Lean & Fast**
- No external dependencies
- Pure vanilla JavaScript
- Single HTML file - just open and run
- Optimized performance

📰 **Core Functionality**
- **Upvoting**: Click the ▲ button to upvote stories (toggle on/off)
- **Multiple Views**: Top Stories, New, and Best
- **Category Filtering**: Filter by All, Tech, Startup, AI/ML, or Science
- **Real-time Updates**: Timestamps update automatically
- **Ranked Stories**: Each story shows its current rank

🎨 **Design Highlights**
- Orange gradient header with sticky navigation
- Elevated card design with subtle shadows
- Upvote system with visual feedback
- Rank badges on each story
- Responsive layout for mobile and desktop

## Getting Started

Simply open `index.html` in your web browser:

```bash
# Open in browser
open index.html

# Or with a local server
python -m http.server 8000
# Then visit http://localhost:8000
```

## Features in Detail

### Voting System
- Click the upvote arrow to vote (or unvote)
- Points update in real-time
- Voted stories are highlighted

### Filtering
- **Top Stories**: Sorted by total points
- **New**: Sorted by most recent
- **Best**: Sorted by points/time ratio (trending)
- **Categories**: Filter by topic

### Story Information
Each story card displays:
- Title and source domain
- Points and rank
- Author name
- Time posted (e.g., "2 hours ago")
- Number of comments

## Customization

The CSS uses CSS variables for easy theming. Edit these in the `:root` selector:

```css
--primary-color: #ff6b35;     /* Main brand color */
--secondary-color: #f7931e;    /* Gradient color */
--background: #fafafa;         /* Page background */
--card-bg: #ffffff;            /* Card background */
```

## Technology Stack

- **HTML5**: Semantic markup
- **CSS3**: Modern layouts with Flexbox, gradients, and animations
- **Vanilla JavaScript**: Dynamic functionality without frameworks

## Browser Support

Works in all modern browsers:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

---

Built with ❤️ | A lean, beautiful news reader
