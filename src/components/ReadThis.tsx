
const WhatTheHellIsThis = () => {
  // Reusable style objects
  const styles = {
    container: {
      maxWidth: '800px',
      margin: '0 auto',
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
      lineHeight: '1.6'
    },
    text: {
      color: 'black'
    },
    heading: {
      color: 'black',
      margin: '0 0 15px 0'
    },
    headingWithFlex: {
      color: 'white',
      margin: '0 0 10px 0',
      display: 'flex',
      alignItems: 'center'
    },
    paragraph: {
      margin: '10px 0',
      color: 'white'
    },
    card: {
      padding: '20px',
      borderRadius: '8px'
    },
    approachCard: {
      border: '2px solid',
      borderRadius: '8px',
      padding: '20px'
    },
    grid: {
      display: 'grid',
      gap: '20px',
      margin: '30px 0'
    },
    list: {
      margin: '0',
      paddingLeft: '20px',
      color: 'black'
    },
    listItem: {
      margin: '8px 0'
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={{ color: 'white', borderBottom: '3px solid #3498db', paddingBottom: '10px' }}>
        React Effect Behaviour
      </h1>
      
      <div style={{ ...styles.card, background: '#f8f9fa', margin: '20px 0' }}>
        <h2 style={styles.heading}>What's This All About?</h2>
        <p style={{ color: 'black', margin: '0', fontSize: '16px' }}>
          This experiment demonstrates <strong>three different approaches</strong> to filtering todos based on their completion status. 
          Each approach has different performance characteristics and potential pitfalls that every React developer should understand.
        </p>
      </div>

      <div style={styles.grid}>
        
        <div style={{ ...styles.approachCard, borderColor: '#e74c3c' }}>
          <h3 style={styles.headingWithFlex}>
            ⚠️ Approach 1: useEffect (Problematic)
          </h3>
          <p style={styles.paragraph}>
            <strong>What it does:</strong> Uses useEffect to filter todos whenever the filter or todos change.
          </p>
          <p style={styles.paragraph}>
            <strong>The Problem:</strong> Creates an infinite loop! The effect updates todos, which triggers the effect again.
          </p>
          <p style={styles.paragraph}>
            <strong>Lesson:</strong> Never update state that's in your useEffect dependency array inside the effect itself.
          </p>
        </div>

        <div style={{ ...styles.approachCard, borderColor: '#f39c12' }}>
          <h3 style={styles.headingWithFlex}>
            ⚡ Approach 2: useMemo (Optimized)
          </h3>
          <p style={styles.paragraph}>
            <strong>What it does:</strong> Uses useMemo to memoize the filtered result based on original todos and filter.
          </p>
          <p style={styles.paragraph}>
            <strong>The Benefit:</strong> Only recalculates when dependencies actually change, preventing unnecessary re-computations.
          </p>
          <p style={styles.paragraph}>
            <strong>Lesson:</strong> Perfect for expensive calculations that depend on specific values.
          </p>
        </div>

        <div style={{ ...styles.approachCard, borderColor: '#27ae60' }}>
          <h3 style={styles.headingWithFlex}>
            🔄 Approach 3: Direct Filter (Simple)
          </h3>
          <p style={styles.paragraph}>
            <strong>What it does:</strong> Filters todos directly in the render method on every render.
          </p>
          <p style={styles.paragraph}>
            <strong>Trade-off:</strong> Runs on every render but is simple and predictable. Fine for small datasets.
          </p>
          <p style={styles.paragraph}>
            <strong>Lesson:</strong> Sometimes the simplest solution is the best, especially when performance isn't critical.
          </p>
        </div>

      </div>

      {/* <div style={{ ...styles.card, background: '#e8f5e8', border: '1px solid #27ae60' }}>
        <h3 style={styles.heading}>🎯 Key Takeaways</h3>
        <ul style={styles.list}>
          <li style={styles.listItem}>
            <strong>useEffect:</strong> Great for side effects, terrible for derived state calculations
          </li>
          <li style={styles.listItem}>
            <strong>useMemo:</strong> Perfect for expensive computations with clear dependencies
          </li>
          <li style={styles.listItem}>
            <strong>Direct calculation:</strong> Simple, predictable, and often good enough
          </li>
          <li style={styles.listItem}>
            <strong>Performance:</strong> Measure first, optimize second. Don't premature optimize!
          </li>
        </ul>
      </div> */}
    </div>
  )
}

export default WhatTheHellIsThis