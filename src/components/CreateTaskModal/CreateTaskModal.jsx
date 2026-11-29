function CreateTaskModal({ onClose }) {
  return (
    <div className="modal">
      <div className="modal__overlay">
        <div className="modal__content">
          <div className="modal__header">
            <div className="modal__header-title-container">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                x="0px"
                y="0px"
                width="38"
                height="38"
                viewBox="0 0 100 100"
              >
                <path
                  fill="var(--color-purple)"
                  d="M38.5,93c-7.513,0-13.709-5.743-14.43-13.07 C16.744,79.209,11,73.013,11,65.5v-40C11,17.505,17.505,11,25.5,11h40c7.513,0,13.709,5.743,14.43,13.07 C87.256,24.791,93,30.987,93,38.5v40C93,86.495,86.495,93,78.5,93H38.5z"
                  opacity=".35"
                ></path>
                <path
                  fill="var(--color-text-primary)"
                  d="M36.5,91c-7.513,0-13.709-5.743-14.43-13.07C14.744,77.209,9,71.013,9,63.5v-40 C9,15.505,15.505,9,23.5,9h40c7.513,0,13.709,5.743,14.43,13.07C85.256,22.791,91,28.987,91,36.5v40C91,84.495,84.495,91,76.5,91 H36.5z"
                ></path>
                <path
                  fill="var(--color-accent)"
                  d="M76.5,84.5h-40c-4.418,0-8-3.582-8-8v-40c0-4.418,3.582-8,8-8h40c4.418,0,8,3.582,8,8v40 C84.5,80.918,80.918,84.5,76.5,84.5z"
                ></path>
                <path
                  fill="var(--color-cyan)"
                  d="M62,70H23.5c-4.418,0-8-3.582-8-8V23.5c0-4.418,3.582-8,8-8H62c4.418,0,8,3.582,8,8V62 C70,66.418,66.418,70,62,70z"
                ></path>
                <path
                  fill="none"
                  stroke="var(--color-purple)"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeMiterlimit="10"
                  strokeWidth="3"
                  d="M76.5,28.5h-5v-5c0-4.418-3.582-8-8-8h-40c-4.418,0-8,3.582-8,8v40c0,4.418,3.582,8,8,8h5v5c0,4.418,3.582,8,8,8h40 c4.418,0,8-3.582,8-8v-40C84.5,32.082,80.918,28.5,76.5,28.5z"
                ></path>
                <g>
                  <path
                    fill="var(--color-text-primary)"
                    d="M36.393,56.701c-0.677,0-1.355-0.258-1.871-0.774l-8.845-8.83 c-1.036-1.033-1.037-2.711-0.003-3.746c1.033-1.036,2.711-1.038,3.746-0.003l6.972,6.96l21.087-21.086 c1.035-1.035,2.711-1.035,3.746,0c1.035,1.034,1.035,2.711,0,3.746L38.266,55.925C37.749,56.443,37.071,56.701,36.393,56.701z"
                  ></path>
                </g>
              </svg>
              <h2 className="modal__header-title">Новая задача</h2>
            </div>

            <button
              className="modal__header-close-btn"
              type="button"
              onClick={onClose}
            >
              <svg
                viewBox="0 0 25 25"
                xmlns="http://www.w3.org/2000/svg"
                fill="var(--color-danger)"
              >
                <path d="M18.148 12.48l5.665-5.66c1.563-1.56 1.563-4.1 0-5.66-1.565-1.57-4.101-1.57-5.665 0l-5.664 5.66-5.664-5.66c-1.563-1.57-4.099-1.57-5.664 0-1.563 1.56-1.563 4.1 0 5.66l5.664 5.66-5.664 5.67c-1.563 1.56-1.563 4.1 0 5.66 1.565 1.57 4.101 1.57 5.664 0l5.664-5.66 5.664 5.66c1.564 1.57 4.1 1.57 5.665 0 1.563-1.56 1.563-4.1 0-5.66l-5.665-5.67z" />
              </svg>
            </button>
          </div>

          <div className="modal__content-form">
            <form className="modal__form">
              <div className="modal__form-grid">
                <div className="modal__form-column modal__form-column--main">
                  <div className="modal__form-field modal__form-field--title">
                    <label className="modal__form-label" htmlFor="task-title">
                      Название задачи
                    </label>
                    <input
                      className="modal__form-input"
                      id="task-title"
                      type="text"
                      placeholder="Название задачи"
                    />
                  </div>

                  <div className="modal__form-field modal__form-field--description">
                    <label className="modal__form-label" htmlFor="task-text">
                      Описание задачи
                    </label>
                    <textarea
                      className="modal__form-textarea"
                      id="task-text"
                      placeholder="Описание задачи"
                    />
                  </div>
                </div>
                <div className="modal__form-column modal__form-column--side">
                  <div className="modal__form-field modal__form-field--priority">
                    <label
                      className="modal__form-label"
                      htmlFor="task-priority"
                    >
                      Приоритет задачи
                    </label>
                    <select
                      className="modal__form-select"
                      id="task-priority"
                      defaultValue="Средний"
                    >
                      <option
                        value="Высокий"
                        className="modal__form-select-high"
                      >
                        Высокий
                      </option>
                      <option
                        value="Средний"
                        className="modal__form-select-medium"
                      >
                        Средний
                      </option>
                      <option value="Низкий" className="modal__form-select-low">
                        Низкий
                      </option>
                    </select>
                  </div>

                  <div className="modal__form-field modal__form-field--tags">
                    <label className="modal__form-label" htmlFor="task-tags">
                      Теги
                    </label>
                    <input
                      className="modal__form-input"
                      id="task-tags"
                      type="text"
                      placeholder="React, Учёба..."
                    />
                  </div>

                  <div className="modal__form-field modal__form-field--deadline">
                    <label className="modal__form-label" htmlFor="task-date">
                      Дедлайн
                    </label>
                    <input
                      className="modal__form-input"
                      id="task-date"
                      type="date"
                    />
                  </div>
                </div>
              </div>
              <button type="submit" className="modal__form-btn">
                Создать задачу
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateTaskModal;
