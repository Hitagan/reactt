import React, { useState, useEffect } from 'react';

class ToggleBtn extends React.Component {
  constructor(props) {
    super(props);
    this.state = { isShown: true };
  }

  handleToggle = () => {
    this.setState(function(prevSt) {
      return { isShown: !prevSt.isShown };
    });
  };

  render() {
    var btnCaption = this.state.isShown ? "Show" : "Hide";
    return <button onClick={this.handleToggle}>{btnCaption}</button>;
  }
}

var TodoListFC = function() {
  var inpState = useState("");
  var inpVal = inpState[0];
  var setInpVal = inpState[1];

  var tasksState = useState([]);
  var tasks = tasksState[0];
  var setTasks = tasksState[1];

  var imgState = useState("");
  var imgUrl = imgState[0];
  var setImgUrl = imgState[1];

  useEffect(function() {
    fetchDogPic();
  }, []);

  var fetchDogPic = function() {
    fetch('https://dog.ceo/api/breeds/image/random')
      .then(function(resp) { return resp.json(); })
      .then(function(data) {
        setImgUrl(data.message);
      })
      .catch(function(err) {
        console.warn("Ошибка загрузки картинки:", err);
      });
  };

  var addTask = function() {
    var trimmed = inpVal.trim();
    if (trimmed !== "") {
      var newList = tasks.concat([trimmed]);
      setTasks(newList);
      setInpVal("");
    }
  };

  var onInputChange = function(e) {
    setInpVal(e.target.value);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Todo List</h1>
      <div>
        <input
          type="text"
          value={inpVal}
          onChange={onInputChange}
          placeholder="Введите задачу..."
        />
        <button onClick={addTask}>Добавить</button>
      </div>

      <ul>
        {tasks.map(function(tsk, idx) {
          return <li key={idx}>{tsk}</li>;
        })}
      </ul>

      <hr />

      <div>
        <h2>Случайная собака</h2>
        {imgUrl && (
          <img
            src={imgUrl}
            alt="Собака"
            style={{ maxWidth: '300px', borderRadius: '8px' }}
          />
        )}
        <br />
        <button onClick={fetchDogPic}>Обновить картинку</button>
      </div>

      <hr />

      <div>
        <h2>Кнопка-переключатель</h2>
        <ToggleBtn />
      </div>
    </div>
  );
};

export default TodoListFC;