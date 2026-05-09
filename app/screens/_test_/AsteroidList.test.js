// import React from "react";
// import * as Redux from 'react-redux';
// import { configure, shallow } from "enzyme";
// import Adapter from "enzyme-adapter-react-16";
// import configureStore from "redux-mock-store";
// import thunk from "redux-thunk";
// import {Provider} from 'react-redux';

// import Data from "./Data"; // array of fake recipes
// import AsteroidList from '../AsteroidList';
// import Asteroid from "../Asteroid"; // our tested component

// configure({ adapter: new Adapter() });

// jest.mock('react-redux', () => ({
//   useSelector: jest.fn(),
//   useDispatch: jest.fn()
// }));

// describe("AsteroidList", () => {
//   let wrapper;
//   let useEffect;
//   let store;

//   const mockUseEffect = () => {
//     useEffect.mockImplementationOnce(f => f());
//   };

//   beforeEach(() => {
//     store = configureStore([thunk])({
//       data: Data,
//       status: "success",
//       isLoading: false,
//       error: null
//     });

//     useEffect = jest.spyOn(React, "useEffect");
//     mockUseEffect();
	
//     Redux.useSelector.mockImplementation(state => store.getState());
//     Redux.useDispatch.mockImplementation(() => store.dispatch);

//     wrapper = shallow(
//     	<Provider store={store}>
//     		<AsteroidList />
//     	</Provider>);
//    });

//   it("should render RecipeItem components if recipes.length > 0", () => {
//     expect(wrapper.length).toHaveLength(5);
//   });
// });

























































// // import Enzyme ,{shallow} from 'enzyme'
// // import Adapter from 'enzyme-adapter-react-16';
// // import createMockStore from 'redux-mock-store';
// // import renderer from 'react-test-renderer';
// // import AsteroidList from '../AsteroidList';
// // import Data from './Data';

// // import { useSelector, useDispatch } from 'react-redux'; 
// // // import * as redux from "react-redux";
// // import { Provider } from 'react-redux';
// // const mockStore = createMockStore([]);

// // Enzyme.configure({ adapter: new Adapter() });

// // // const mockDispatch = jest.fn();
// // // jest.mock('react-redux', () => ({
// // //   useSelector: jest.fn(),
// // //   useDispatch: () => mockDispatch
// // // }));
     
// // jest.mock('next/router', () => ({ push: jest.fn() }), { virtual: true });

// // jest.mock('react-redux', () => {

// //   const originalReactRedux = jest.requireActual('react-redux');
// //   const mDispatch = jest.fn();
// //   const mUseDispatch = jest.fn(() => mDispatch);
// //   return {
// //     ...originalReactRedux,
// //     useDispatch: mUseDispatch,
// //   };
// // });

// // describe('61928263', () => {
// //   afterEach(() => {
// //     jest.clearAllMocks();
// //   });
// //   afterAll(() => {
// //     jest.resetAllMocks();
// //   });
// //   it('should pass without using mock store', () => {
// //   		const state = {
// //       stateDatalist: [],
// //       CountryDatalist: [],
// //     };
// //     const store = mockStore(state);
// //     const wrapper = shallow(
// //       <Provider store={store}>
// //         <AsteroidList />
// //       </Provider>
// //     );
// //     console.log(store.getActions())
// //     expect(store.getActions()).toEqual([{ type: 'FETCH_ASTEROIDS' }]);

// //     // const wrapper = shallow(<AsteroidList />);
// //     // expect(wrapper.find('LoadingMessage')).toBeTruthy();
// //     // expect(useDispatch).toBeCalledTimes(1);
// //     // const mDispatch = useDispatch(); // get the mocked dispatch function
// //     // expect(mDispatch).toBeCalledWith({ type: 'FETCH_ASTEROIDS' });
// //     // expect(Router.push).toBeCalledWith('/');
// //   });
// // });

// // // it('renders correctly', () => {
// // //   const useDispatchSpy = jest.spyOn(redux, 'useDispatch');	
// // //   const mockedDispatch = jest.fn();
// // //   useDispatchSpy.mockReturnValue(mockedDispatch);
// // //   const mystate = useSelector.mockImplementation((selectorFn) => selectorFn);
// // //   const wrapper = shallow(<AsteroidList />);
// // //   expect(mystate).toHaveBeenCalledWith();
// // //   useDispatchSpy.mockClear();
// // // });
















// // // import React from "react";
// // // import { configure, shallow } from "enzyme";
// // // import Adapter from "enzyme-adapter-react-16";
// // // import configureStore from "redux-mock-store";
// // // import thunk from "redux-thunk";

// // // import { fakeRecipes } from "./fakeData"; // array of fake recipes
// // // import * as ReactReduxHooks from "./react-redux-hooks";
// // // import RecipeList from "./RecipeList"; // our tested component
// // // import RecipeItem from "./RecipeItem";

// // // configure({ adapter: new Adapter() });














// // // describe("RecipeList", () => {
// // //   let wrapper;
// // //   let useEffect;
// // //   let store;

// // //   const mockUseEffect = () => {
// // //     useEffect.mockImplementationOnce(f => f());
// // //   };

// // //   beforeEach(() => {
// // //     store = configureStore([thunk])({
// // //       recipes: fakeRecipes,
// // //       isLoading: false,
// // //       error: null
// // //     });

// // //     useEffect = jest.spyOn(React, "useEffect");
// // //     mockUseEffect();
// // //     mockUseEffect();

// // //     jest
// // //       .spyOn(ReactReduxHooks, "useSelector")
// // //       .mockImplementation(state => store.getState());

// // //     jest
// // //       .spyOn(ReactReduxHooks, "useDispatch")
// // //       .mockImplementation(() => store.dispatch);

// // //     wrapper = shallow(<RecipeList store={store} />);
// // //   });

// // //   describe("on mount", () => {
// // //     it("dispatch search action to store", () => {
// // //       const actions = store.getActions();
// // //       expect(actions).toEqual([
// // //         { type: "SEARCH", query: "all" },
// // //         { type: "SEARCH_SUCCESS", recipes: fakeRecipes }
// // //       ]);
// // //     });
// // //   });

// // //   it("should render RecipeItem components if recipes.length > 0", () => {
// // //     expect(wrapper.find(RecipeItem)).toHaveLength(3);
// // //   });
// // // });
