import { useState, useRef } from 'react';
import { useTodos } from './hooks/useTodos';
import { TodoItem } from './components/TodoItem';
import type { Filter } from './types';

const FILTERS: { label: string; value: Filter }[] = [
  { label: 'すべて', value: 'all' },
  { label: '未完了', value: 'active' },
  { label: '完了済み', value: 'completed' },
];

function App() {
  const [input, setInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const {
    todos,
    allTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    toggleAll,
    activeCount,
    completedCount,
  } = useTodos();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    addTodo(input);
    setInput('');
    inputRef.current?.focus();
  };

  const isEmpty = allTodos.length === 0;
  const allCompleted = allTodos.length > 0 && allTodos.every(t => t.completed);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950 flex flex-col items-center pt-14 pb-20 px-4">
      <h1 className="text-5xl font-bold tracking-[0.3em] text-indigo-500 dark:text-indigo-400 mb-8 drop-shadow-sm select-none">
        TODO
      </h1>

      <div className="w-full max-w-md space-y-3">
        {/* Input card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md shadow-indigo-100/70 dark:shadow-black/30">
          <form onSubmit={handleSubmit} className="flex items-center gap-2 px-4 py-3">
            <button
              type="button"
              onClick={() => toggleAll(allTodos)}
              disabled={isEmpty}
              aria-label="すべてを切り替え"
              className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full transition-all ${
                isEmpty
                  ? 'invisible'
                  : allCompleted
                  ? 'text-indigo-500 dark:text-indigo-400'
                  : 'text-gray-300 dark:text-gray-600 hover:text-gray-500 dark:hover:text-gray-400'
              }`}
            >
              <svg className="w-5 h-5" viewBox="0 0 20 20" fill="none">
                <path
                  d="M5 10l4 4 6-6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="新しいタスクを追加..."
              autoFocus
              className="flex-1 bg-transparent outline-none text-gray-700 dark:text-gray-200 placeholder-gray-300 dark:placeholder-gray-600 text-sm"
            />

            <button
              type="submit"
              disabled={!input.trim()}
              className="flex-shrink-0 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-30 disabled:cursor-not-allowed text-white rounded-xl px-4 py-1.5 text-sm font-medium transition-colors"
            >
              追加
            </button>
          </form>
        </div>

        {/* Todo list */}
        {todos.length > 0 && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md shadow-indigo-100/70 dark:shadow-black/30 overflow-hidden">
            <ul>
              {todos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onEdit={editTodo}
                />
              ))}
            </ul>
          </div>
        )}

        {/* Empty state */}
        {todos.length === 0 && (
          <div className="text-center py-12 text-gray-400 dark:text-gray-600 text-sm select-none">
            {filter === 'all'
              ? 'タスクがありません。上のフォームから追加してください。'
              : 'このフィルターに該当するタスクがありません。'}
          </div>
        )}

        {/* Footer */}
        {!isEmpty && (
          <div className="flex items-center justify-between text-xs text-gray-400 dark:text-gray-500 px-1 pt-1">
            <span className="min-w-[4rem]">{activeCount} 件残り</span>

            <div className="flex gap-0.5">
              {FILTERS.map(f => (
                <button
                  key={f.value}
                  onClick={() => setFilter(f.value)}
                  className={`px-2.5 py-1 rounded-lg transition-colors text-xs ${
                    filter === f.value
                      ? 'border border-indigo-300 dark:border-indigo-700 text-indigo-500 dark:text-indigo-400'
                      : 'hover:text-gray-600 dark:hover:text-gray-300'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="min-w-[4rem] text-right">
              {completedCount > 0 ? (
                <button
                  onClick={clearCompleted}
                  className="hover:text-red-400 transition-colors"
                >
                  完了済みを削除
                </button>
              ) : (
                <span className="invisible">完了済みを削除</span>
              )}
            </div>
          </div>
        )}
      </div>

      {!isEmpty && (
        <p className="mt-8 text-xs text-gray-300 dark:text-gray-700 select-none">
          ダブルクリックでタスクを編集
        </p>
      )}
    </div>
  );
}

export default App;
