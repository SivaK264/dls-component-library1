import { Accordion } from './components/Accordion';

const items = [
  {
    id: 'panel-one',
    title: 'Panel one',
    content: 'Content for panel one'
  },
  {
    id: 'panel-two',
    title: 'Panel two',
    content: 'Content for panel two'
  },
  {
    id: 'panel-three',
    title: 'Panel three',
    content: 'Content for panel three'
  }
];

function App() {
  return (
    <main style={{ padding: '2rem', maxWidth: '700px' }}>
      <h1>DLS Accordion Component</h1>

      <section>
        <h2>Multiple expanded panels</h2>
        <Accordion items={items} />
      </section>

      <section>
        <h2>Single expanded panel</h2>
        <Accordion items={items} shouldAllowMultipleExpanded={false} />
      </section>
    </main>
  );
}

export default App;
