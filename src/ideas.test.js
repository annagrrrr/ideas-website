
import { describe, it, expect } from 'vitest'
import {
  initialIdeas,
  filterIdeas,
  getRandomIdea,
  createIdea,
} from './ideas'

describe('Фильтрация идей', () => {
  it('возвращает все идеи при выборе категории Все', () => {
    const result = filterIdeas(initialIdeas, 'Все')

    expect(result).toHaveLength(8)
  })

  it('возвращает только идеи выбранной категории', () => {
    const result = filterIdeas(initialIdeas, 'Обучение')

    expect(result.length).toBe(2)
    expect(result.every((idea) => idea.category === 'Обучение')).toBe(true)
  })

  it('возвращает пустой массив, если в категории нет идей', () => {
    const result = filterIdeas([], 'Отдых')

    expect(result).toEqual([])
  })
})

describe('Генерация случайной идеи', () => {
  it('возвращает идею из переданного списка', () => {
    const result = getRandomIdea(initialIdeas, () => 0)

    expect(result).toEqual(initialIdeas[0])
  })

  it('возвращает последнюю идею при случайном значении 0.99', () => {
    const result = getRandomIdea(initialIdeas, () => 0.99)

    expect(result).toEqual(initialIdeas[7])
  })

  it('возвращает null для пустого списка', () => {
    const result = getRandomIdea([])

    expect(result).toBeNull()
  })
})

describe('Создание новой идеи', () => {
  it('создаёт идею с правильными данными', () => {
    const result = createIdea('Новая идея', 'Творчество', 100)

    expect(result).toEqual({
      id: 100,
      title: 'Новая идея',
      category: 'Творчество',
    })
  })

  it('удаляет лишние пробелы по краям названия', () => {
    const result = createIdea('  Моя идея  ', 'Отдых', 101)

    expect(result.title).toBe('Моя идея')
  })

  it('не создаёт идею с пустым названием', () => {
    const result = createIdea('   ', 'Отдых', 102)

    expect(result).toBeNull()
  })
})
