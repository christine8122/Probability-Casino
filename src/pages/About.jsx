import { PageHead, Lesson } from '../components/ui.jsx'

export default function About() {
  return (
    <>
      <PageHead level="About" icon="📖" title="About This Project">
        The Probability Casino is an interactive website made for a math final project. It teaches probability
        by letting you play casino-style games and compare what the math predicts with what actually happens.
      </PageHead>

      <Lesson title="How to use it">
        <ol className="steps">
          <li><strong>Play a few rounds by hand</strong> to get a feel for each game.</li>
          <li><strong>Run the simulator</strong> (100, 1,000, or 10,000 trials) to see the long-run pattern.</li>
          <li><strong>Compare</strong> the theoretical probability (gold) to your experimental results.</li>
          <li><strong>Read the math section</strong> under each table to see why the numbers come out the way they do.</li>
          <li><strong>Cash out</strong> with the quiz at the end.</li>
        </ol>
      </Lesson>

      <Lesson title="Concepts covered">
        <div className="concept-grid">
          <a href="#coin" className="concept"><strong>🪙 Coin Flip</strong><span>Basic probability, the Law of Large Numbers, independent events, the Gambler's Fallacy</span></a>
          <a href="#dice" className="concept"><strong>🎲 Double Dice</strong><span>Sample spaces, probability distributions, counting outcomes</span></a>
          <a href="#cards" className="concept"><strong>🃏 Card Draw</strong><span>The Addition Rule ("or"), the Multiplication Rule ("and"), with vs. without replacement</span></a>
          <a href="#monty" className="concept"><strong>🚪 Monty Hall</strong><span>Conditional probability and how new information changes the odds</span></a>
        </div>
      </Lesson>

      <Lesson title="Built with">
        <p>
          React and Vite, deployed on Vercel. All of the simulations use JavaScript's random number generator
          (<code>Math.random()</code>), and the charts are drawn with plain SVG, with no outside libraries.
        </p>
      </Lesson>
    </>
  )
}
