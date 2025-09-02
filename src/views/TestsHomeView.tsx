import React from 'react';
import MultiplicationTable from './tests/MultiplicationTable';
import UnitConverter from './tests/UnitConverter';
import PasswordValidator from './tests/PasswordValidator';
import ClickCounter from './tests/ClickCounter';
import TodoList from './tests/TodoList';

const TestsHomeView: React.FC = () => {
  return (
    <div style={{ padding: 16 }}>

      <section style={{ marginBottom: 24 }}>
        <MultiplicationTable />
      </section>

      <hr />

      <section style={{ marginBottom: 24 }}>
        <UnitConverter />
      </section>

      <hr />

      <section style={{ marginBottom: 24 }}>
        <PasswordValidator />
      </section>

      <hr />

      <section style={{ marginBottom: 24 }}>
        <ClickCounter />
      </section>

      <hr />

      <section style={{ marginBottom: 24 }}>
        <TodoList />
      </section>
    </div>
  );
};

export default TestsHomeView;
