
export const initialIdeas = [
  { id: 1, title: 'Устроить пикник', category: 'Отдых' },
  { id: 2, title: 'Научиться готовить новое блюдо', category: 'Обучение' },
  { id: 3, title: 'Сходить в незнакомое кафе', category: 'Отдых' },
  { id: 4, title: 'Создать личный сайт', category: 'Творчество' },
  { id: 5, title: 'Прочитать новую книгу', category: 'Обучение' },
  { id: 6, title: 'Нарисовать картину', category: 'Творчество' },
  { id: 7, title: 'Попробовать новый вид спорта', category: 'Спорт' },
  { id: 8, title: 'Прогуляться по новому маршруту', category: 'Спорт' },
]

export function filterIdeas(ideas, category) {
  if (category === 'Все') {
    return ideas
  }

  return ideas.filter((idea) => idea.category === category)
}

export function getRandomIdea(ideas, random = Math.random) {
  if (ideas.length === 0) {
    return null
  }

  const randomIndex = Math.floor(random() * ideas.length)
  return ideas[randomIndex]
}

export function createIdea(title, category, id = Date.now()) {
  const trimmedTitle = title.trim()

  if (!trimmedTitle) {
    return null
  }

  return {
    id,
    title: trimmedTitle,
    category,
  }
}
