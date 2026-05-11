import React, { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: '7주차 리액트 과제 제출하기', done: false, priority: 'HIGH' },
    { id: 2, text: '집 가서 꿀잠자기 😴', done: false, priority: 'MEDIUM' },
    { id: 3, text: '세션 내용 복습 완료하기', done: true, priority: 'LOW' },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('ALL');

  const handleAdd = () => {
    if (!inputValue.trim()) return;
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      done: false,
      priority: 'MEDIUM',
    };
    setTodos([newTodo, ...todos]);
    setInputValue('');
  };

  const toggleDone = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'DONE') return todo.done;
    if (filter === 'NOT_DONE') return !todo.done;
    return true;
  });

  const getPriorityStyle = (priority, done) => {
    if (done) return { background: '#f8f9fa', color: '#adb5bd', border: '1px solid #e9ecef' };
    switch (priority) {
      case 'HIGH': return { background: '#fff5f5', color: '#fa5252', border: '1px solid #ffc9c9' };
      case 'MEDIUM': return { background: '#fff9db', color: '#fab005', border: '1px solid #ffec99' };
      default: return { background: '#ebfbee', color: '#40c057', border: '1px solid #b2f2bb' };
    }
  };

  return (
    <div style={{ backgroundColor: '#f0f2f5', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'flex-start', paddingTop: '50px', fontFamily: 'sans-serif' }}>
      <div style={{ width: '100%', maxWidth: '450px', backgroundColor: 'white', borderRadius: '24px', padding: '32px', boxShadow: '0 20px 40px rgba(0,0,0,0.08)' }}>
        <h1 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1c1e21', marginBottom: '24px', textAlign: 'center' }}>✨MY TODO✨</h1>
        
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
          <input 
            style={{ flex: 1, padding: '14px 18px', borderRadius: '16px', border: '2px solid #f1f3f5', fontSize: '15px', backgroundColor: '#f8f9fa' }}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="새로운 할 일을 입력하세요..."
          />
          <button onClick={handleAdd} style={{ padding: '0 20px', backgroundColor: '#4dabf7', color: 'white', border: 'none', borderRadius: '16px', fontWeight: 'bold', cursor: 'pointer' }}>추가</button>
        </div>

        <div style={{ display: 'flex', gap: '6px', marginBottom: '24px', justifyContent: 'center' }}>
          {['ALL', 'DONE', 'NOT_DONE'].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{ padding: '8px 16px', fontSize: '13px', fontWeight: '600', borderRadius: '12px', border: 'none', backgroundColor: filter === f ? '#1c1e21' : '#f1f3f5', color: filter === f ? 'white' : '#868e96', cursor: 'pointer' }}>
              {f === 'ALL' ? '전체' : f === 'DONE' ? '완료' : '미완료'}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {filteredTodos.map(todo => (
            <div key={todo.id} onClick={() => toggleDone(todo.id)} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderRadius: '18px', cursor: 'pointer', ...getPriorityStyle(todo.priority, todo.done) }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{ fontSize: '20px' }}>{todo.done ? '✅' : '👀'}</span>
                <span style={{ fontSize: '16px', fontWeight: '600', textDecoration: todo.done ? 'line-through' : 'none' }}>{todo.text}</span>
              </div>
              <div style={{ fontSize: '11px', fontWeight: '800', padding: '4px 8px', borderRadius: '8px', backgroundColor: 'rgba(255,255,255,0.5)' }}>{todo.priority}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;