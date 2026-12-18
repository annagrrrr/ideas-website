
import { useState } from 'react'
import './App.css'
import {
  initialIdeas,
  filterIdeas,
  getRandomIdea,
  createIdea,
} from './ideas'


const categories = ['Все', 'Отдых', 'Обучение', 'Творчество', 'Спорт']

function App() {
  const [ideas, setIdeas] = useState(initialIdeas)
  const [selectedCategory, setSelectedCategory] = useState('Все')
  const [currentIdea, setCurrentIdea] = useState(null)
  const [newIdea, setNewIdea] = useState('')
  const [newCategory, setNewCategory] = useState('Отдых')

  const filteredIdeas = filterIdeas(ideas, selectedCategory)

  function generateIdea() {
    setCurrentIdea(getRandomIdea(filteredIdeas))
  }

  function addIdea(event) {
    event.preventDefault()

    const idea = createIdea(newIdea, newCategory)

    if (!idea) return

    setIdeas((previousIdeas) => [...previousIdeas, idea])
    setNewIdea('')
  }

  return (
    <main className="app">
      <header className="header">
        <div className="logo">💡 Random Ideas</div>
        <span className="header-label">Платформа случайных идей</span>
      </header>

      <section className="hero">
        <p className="eyebrow">ТВОЯ СЛЕДУЮЩАЯ ИДЕЯ НАЧИНАЕТСЯ ЗДЕСЬ</p>
        <h1>Не знаешь, чем заняться?</h1>
        <p className="subtitle">
          Выбери категорию и позволь случайности вдохновить тебя!
        </p>

        <div className="categories">
          {categories.map((category) => (
            <button
              key={category}
              className={selectedCategory === category ? 'category active' : 'category'}
              onClick={() => {
                setSelectedCategory(category)
                setCurrentIdea(null)
              }}
            >
              {category}
            </button>
          ))}
        </div>

        <button className="generate-button" onClick={generateIdea}>
          🎲 Сгенерировать идею
        </button>

        {currentIdea && (
          <div className="idea-result">
            <span className="result-category">{currentIdea.category}</span>
            <h2>{currentIdea.title}</h2>
            <p>Почему бы не попробовать? ✨</p>
          </div>
        )}
      </section>

      <section className="ideas-section">
        <h2>Коллекция идей</h2>
        <p className="section-description">
          Выбирай то, что тебе по душе.
        </p>

        <div className="ideas-grid">
          {filteredIdeas.map((idea) => (
            <article className="idea-card" key={idea.id}>
              <span>{idea.category}</span>
              <h3>{idea.title}</h3>
            </article>
          ))}
        </div>

        {filteredIdeas.length === 0 && (
          <p>В этой категории пока нет идей.</p>
        )}
      </section>

      <section className="form-section">
        <h2>Предложить свою идею</h2>
        <p className="section-description">
          Поделись вдохновением с другими!
        </p>

        <form onSubmit={addIdea} className="idea-form">
          <input
            type="text"
            placeholder="Напиши свою идею..."
            value={newIdea}
            onChange={(event) => setNewIdea(event.target.value)}
          />

          <select
            value={newCategory}
            onChange={(event) => setNewCategory(event.target.value)}
          >
            {categories.filter((category) => category !== 'Все').map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <button type="submit">Добавить идею</button>
        </form>
      </section>

      <footer>
        Random Ideas Platform · 2026
      </footer>
    </main>
  )
}

export default App
