// Import Component class from React and custom CSS
import { Component } from "react";
import './App.css';

// Define a class-based React component
class App extends Component {
  constructor(props) {
    super(props);

    // Initialize component state
    this.state = {
      person: {
        fullName: 'Marcus', // Person's full name
        bio: 'Just do what makes you happy', // Bio text
        imgScr: 'https://comicvine.gamespot.com/a/uploads/scale_small/11174/111743204/9725017-actioncomics%231081davidtalaski.jpg', // Profile image URL
        profession: 'Senior Man', // Profession
      },
      shows: false, // Controls whether profile info is displayed
      mountedTime: 0 // Timer to track how long component has been mounted
    };
  }

  // Lifecycle method: runs once after the component mounts
  componentDidMount() {
    // Start a timer that increments mountedTime by 1 every second
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        mountedTime: prevState.mountedTime + 1
      }));
    }, 1000);
  }

  // Lifecycle method: runs just before the component is removed from DOM
  componentWillUnmount() {
    // Clear timer to prevent memory leaks
    clearInterval(this.timer);
  }

  // Toggle method: switches "shows" between true and false
  toggler = () => {
    this.setState({ shows: !this.state.shows });
  };

  // Render method: describes what UI should look like
  render() {
    // Destructure state for easier access
    const { person, shows, mountedTime } = this.state;
    const { imgScr, fullName, profession, bio } = person;

    return (
      <div>
        <h1>Checkpoint</h1>

        {/* Display profile only if "shows" is true */}
        {shows && (
          <div>
            <img src={imgScr} alt="profile" />
            <h2>{fullName}</h2>
            <p><strong>Profession:</strong> {profession}</p>
            <p><strong>Bio:</strong> {bio}</p>
          </div>
        )}

        {/* Button toggles profile visibility */}
        <button onClick={this.toggler}>Toggle Show</button>

        {/* Display time since component mounted */}
        <p>Time since mount {mountedTime}</p>
      </div>
    );
  }
}

// Export App so it can be used in index.js
export default App;
