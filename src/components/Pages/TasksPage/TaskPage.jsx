function TasksPage({ onOpenModal }) {
  return (
    <section className="tasks-page">
      <div className="tasks-page__header">
        <div className="tasks-page__heading">
          <h1 className="tasks-page__title">Мои задачи</h1>
          <p className="tasks-page__subtitle">
            Управляй своими задачами и следи за прогрессом
          </p>
        </div>

        <button
          className="tasks-page__create-btn"
          type="button"
          onClick={onOpenModal}
        >
          <span className="tasks-page__create-icon">+</span>
          Создать задачу
        </button>
      </div>

      <div className="tasks-page__toolbar">
        <nav className="tasks-page__filters">
          <button className="tasks-page__filter tasks-page__filter--active">
            Все задачи
            <span className="tasks-page__filter-count">12</span>
          </button>

          <button className="tasks-page__filter">
            К выполнению
            <span className="tasks-page__filter-count">3</span>
          </button>

          <button className="tasks-page__filter">
            В работе
            <span className="tasks-page__filter-count">5</span>
          </button>

          <button className="tasks-page__filter">
            Выполненные
            <span className="tasks-page__filter-count">4</span>
          </button>
        </nav>

        <div className="tasks-page__controls">
          <label className="tasks-page__search">
            <span className="tasks-page__search-icon">⌕</span>
            <input
              className="tasks-page__search-input"
              type="search"
              placeholder="Поиск задач..."
            />
          </label>

          <label className="tasks-page__sort">
            <span className="tasks-page__sort-label">Сортировка:</span>
            <select className="tasks-page__sort-select">
              <option>По дате создания</option>
              <option>По сроку выполнения</option>
              <option>По приоритету</option>
            </select>
          </label>
        </div>
      </div>

      <div className="tasks-page__list">
        <div className="tasks-page__list-header">
          <span className="tasks-page__column tasks-page__column--task">
            Задача
          </span>
          <span className="tasks-page__column tasks-page__column--priority">
            Приоритет
          </span>
          <span className="tasks-page__column tasks-page__column--deadline">
            Срок
          </span>
          <span className="tasks-page__column tasks-page__column--status">
            Статус
          </span>
          <span className="tasks-page__column tasks-page__column--actions">
            Действия
          </span>
        </div>

        <article className="task-item">
          <div className="task-item__main">
            <span className="task-item__indicator task-item__indicator--active"></span>

            <div className="task-item__content">
              <h3 className="task-item__title">Доработать Task Tracker</h3>
              <p className="task-item__description">
                Реализовать создание и отображение задач
              </p>
              <div className="task-item__tags">
                <span className="task-item__tag">React</span>
                <span className="task-item__tag">Frontend</span>
              </div>
            </div>
          </div>

          <div className="task-item__priority">
            <span className="task-item__priority-dot task-item__priority-dot--high"></span>
            Высокий
          </div>

          <time className="task-item__deadline" dateTime="2026-11-30">
            30 ноября
          </time>

          <span className="task-item__status task-item__status--progress">
            В работе
          </span>

          <div className="task-item__actions">
            <button
              className="task-item__action"
              type="button"
              aria-label="Редактировать"
            >
              ✎
            </button>
            <button
              className="task-item__action"
              type="button"
              aria-label="Удалить"
            >
              ×
            </button>
          </div>
        </article>

        <article className="task-item">
          <div className="task-item__main">
            <span className="task-item__indicator task-item__indicator--pending"></span>

            <div className="task-item__content">
              <h3 className="task-item__title">Изучить CSS Grid</h3>
              <p className="task-item__description">
                Разобраться с размещением элементов в сетке
              </p>
              <div className="task-item__tags">
                <span className="task-item__tag">CSS</span>
                <span className="task-item__tag">Learning</span>
              </div>
            </div>
          </div>

          <div className="task-item__priority">
            <span className="task-item__priority-dot task-item__priority-dot--medium"></span>
            Средний
          </div>

          <time className="task-item__deadline" dateTime="2026-12-02">
            2 декабря
          </time>

          <span className="task-item__status task-item__status--pending">
            К выполнению
          </span>

          <div className="task-item__actions">
            <button
              className="task-item__action"
              type="button"
              aria-label="Редактировать"
            >
              ✎
            </button>
            <button
              className="task-item__action"
              type="button"
              aria-label="Удалить"
            >
              ×
            </button>
          </div>
        </article>

        <article className="task-item task-item--completed">
          <div className="task-item__main">
            <span className="task-item__indicator task-item__indicator--completed"></span>

            <div className="task-item__content">
              <h3 className="task-item__title">Настроить структуру проекта</h3>
              <p className="task-item__description">
                Создать компоненты и распределить файлы
              </p>
              <div className="task-item__tags">
                <span className="task-item__tag">React</span>
              </div>
            </div>
          </div>

          <div className="task-item__priority">
            <span className="task-item__priority-dot task-item__priority-dot--low"></span>
            Низкий
          </div>

          <time className="task-item__deadline" dateTime="2026-11-25">
            25 ноября
          </time>

          <span className="task-item__status task-item__status--completed">
            Выполнено
          </span>

          <div className="task-item__actions">
            <button
              className="task-item__action"
              type="button"
              aria-label="Редактировать"
            >
              ✎
            </button>
            <button
              className="task-item__action"
              type="button"
              aria-label="Удалить"
            >
              ×
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}

export default TasksPage;
