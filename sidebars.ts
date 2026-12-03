import type { SidebarsConfig } from '@docusaurus/plugin-content-docs';


const sidebar: SidebarsConfig[string] = [
  {
    type: 'category', label: 'Общее',
    link: {type: 'doc', id: 'common/index'},
    items: [
      {type: 'doc', id: 'common/licensing', label: 'Лицензирование'},
      {type: 'doc', id: 'common/semver', label: 'Semantic Versioning'},
      {type: 'doc', id: 'common/cli', label: 'Командная строка'},
      {type: 'doc', id: 'common/git', label: 'Git'},
      {type: 'doc', id: 'common/oop', label: 'ООП'},
      {type: 'doc', id: 'common/solid', label: 'Принципы SOLID'},
      {type: 'doc', id: 'common/tdd', label: 'Test Driven Development'},
      {type: 'doc', id: 'common/uri', label: 'URI'},
      {type: 'doc', id: 'common/linux', label: 'Linux'},
      {type: 'doc', id: 'common/bookmarks', label: 'Закладки'},
    ],
  },
  {
    type: 'category', label: 'C++',
    link: {type: 'doc', id: 'cpp/index'},
    items: [
      {
        type: 'category', label: 'Язык',
        link: {type: 'generated-index', title: 'Язык'},
        items: [
          {type: 'doc', id: 'cpp/language/reference', label: 'Ссылки'},
          {type: 'doc', id: 'cpp/language/constructor', label: 'Конструкторы и деструктор'},
          {type: 'doc', id: 'cpp/language/casting', label: 'Приведение типов'},
          {type: 'doc', id: 'cpp/language/iterator', label: 'Итераторы'},
          {type: 'doc', id: 'cpp/language/copy-elision', label: 'Copy elision'},
          {type: 'doc', id: 'cpp/language/code-splitting', label: 'Разделение кода'},
        ],
      },
      {
        type: 'category', label: 'Стандартная библиотека',
        link: {type: 'doc', id: 'cpp/std/index'},
        items: [
          {type: 'doc', id: 'cpp/std/string', label: 'string'},
          {type: 'doc', id: 'cpp/std/map', label: 'map'},
          {type: 'doc', id: 'cpp/std/optional', label: 'optional'},
        ],
      },
      {type: 'doc', id: 'cpp/style-guide', label: 'Style Guide'},
      {type: 'doc', id: 'cpp/libraries', label: 'Библиотеки'},
      {type: 'doc', id: 'cpp/cmake', label: 'CMake'},
    ],
  },
  {
    type: 'category', label: 'TypeScript',
    link: {type: 'doc', id: 'ts/index'},
    items: [
      {type: 'doc', id: 'ts/ecmascript', label: 'Стандарты ECMAScript'},
      {type: 'doc', id: 'ts/tsconfig', label: 'TSConfig'},
      {type: 'doc', id: 'ts/object', label: 'Object'},
      {type: 'doc', id: 'ts/iterator', label: 'Итераторы'},
      {type: 'doc', id: 'ts/regex', label: 'Регулярные выражения'},
      {type: 'doc', id: 'ts/jsdoc', label: 'JSDoc'},
    ],
  },
  {
    type: 'category', label: 'Базы данных',
    link: {type: 'doc', id: 'db/index'},
    items: [
      {type: 'doc', id: 'db/sql', label: 'SQL'},
      {type: 'doc', id: 'db/normalization', label: 'Нормализация'},
    ],
  },
  {
    type: 'category', label: 'Теория компиляции',
    link: {type: 'doc', id: 'compiler/index'},
    items: [
      {
        type: 'category', label: 'Лексический анализ',
        link: {type: 'doc', id: 'compiler/lexer/index'},
        items: [
          'compiler/lexer/regex-transform',
          'compiler/lexer/regex-to-dfa',
          'compiler/lexer/regex-tree',
        ],
      },
      {
        type: 'category', label: 'Синтаксический анализ',
        link: {type: 'doc', id: 'compiler/parser/index'},
        items: [
          'compiler/parser/grammar',
          'compiler/parser/grammar-extensions',
          'compiler/parser/bottom-up',
          'compiler/parser/lalr',
        ],
      },
    ],
  },
  {
    type: 'category', label: 'Low Level',
    link: {type: 'doc', id: 'low-level/index'},
    items: [
      {type: 'doc', id: 'low-level/cpu', label: 'Процессор'},
      {type: 'doc', id: 'low-level/data-structures', label: 'Структуры данных'},
      {type: 'doc', id: 'low-level/program-structure', label: 'Структура программы'},
      {type: 'doc', id: 'low-level/asm', label: 'Ассемблер'},
      {type: 'doc', id: 'low-level/call-stack', label: 'Стек вызовов'},
    ],
  },
  {
    type: 'category', label: 'Математика',
    link: {type: 'doc', id: 'math/index'},
    items: [
      {type: 'doc', id: 'math/affine-transformation', label: 'Аффинные преобразования'},
    ],
  },
];

export default {main: sidebar};
