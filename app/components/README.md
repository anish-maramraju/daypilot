# GravityWell Component

A beautiful space-themed focus timer component with orbital animations and gravity depth visualization.

## Features

- 🌌 **Full-screen space overlay** with animated starfield
- ⏱️ **Circular timer display** with orbital ring animations
- 📊 **Gravity depth meter** (1-10) that increases with focus duration
- ⏸️ **Pause/Resume** functionality
- ❌ **Abort mission** to exit early
- 🔊 **Sound toggle** for ambient space sounds
- ⌨️ **ESC key support** to quickly abort
- ✨ **Glass-morphism UI** with smooth framer-motion animations

## Usage

```tsx
import GravityWell from './components/GravityWell';

function MyComponent() {
  const [showTimer, setShowTimer] = useState(false);

  return (
    <>
      <button onClick={() => setShowTimer(true)}>
        Start Focus Session
      </button>

      {showTimer && (
        <GravityWell
          duration={25} // Duration in minutes
          onComplete={() => {
            setShowTimer(false);
            console.log('Focus session completed!');
          }}
          onAbort={() => {
            setShowTimer(false);
            console.log('Focus session aborted');
          }}
        />
      )}
    </>
  );
}
```

## Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `duration` | `number` | Yes | Focus session duration in minutes |
| `onComplete` | `() => void` | No | Callback fired when timer completes |
| `onAbort` | `() => void` | No | Callback fired when user aborts mission |

## Keyboard Shortcuts

- **ESC** - Abort mission and close timer

## Color Scheme

The component uses a space-themed color palette:

- **Space Black**: `#0A0E1A` - Deep space background
- **Nebula Purple**: `#6B46C1` - Accent color for UI elements
- **Thrust Cyan**: `#06B6D4` - Primary interactive elements

## Gravity Depth Levels

The gravity depth meter automatically increases as the user focuses:

- **Level 1-2**: 0-20% progress (Starting depth)
- **Level 3-4**: 20-40% progress (Light focus)
- **Level 5-6**: 40-60% progress (Medium focus)
- **Level 7-8**: 60-80% progress (Deep focus)
- **Level 9-10**: 80-100% progress (Maximum depth)

## Animations

- **Orbital Rings**: 3 rings rotating at different speeds (30s, 45s, 60s)
- **Stars**: Pulsing background stars with randomized timing
- **Progress Ring**: Smooth circular progress indicator
- **Gravity Meter**: Animated fill with gradient effect

## Dependencies

- `framer-motion` - For smooth animations
- `lucide-react` - For icon components
- `react` - For component logic

## Future Enhancements

- [ ] Actual ambient space sound integration
- [ ] Pause duration tracking
- [ ] Session history/statistics
- [ ] Multiple timer presets
- [ ] Custom color themes
- [ ] Haptic feedback on mobile

