import Header from '@components/Header';
import Form from '@components/Form';
import Input from '@components/Input';
import Label from '@components/Label';
import { PathDecorationTop, PathDecorationBottom } from '@components/PathDecoration';

const CreateHabit = () => {
  return (
    <main className="relative mx-auto container max-w-screen-xl min-h-screen grid place-content-center overflow-hidden">
      <PathDecorationTop />
      <PathDecorationBottom />

      <Header />

      <Form >
        <div className="mb-5">
          <Label htmlFor="title">Your Email</Label>
          <Input type="text" id="title" placeholder="Enter your title" />
        </div>

        <div className="mb-5">
          <Label htmlFor="frequency">Your frequency</Label>
          <Input type="number" id="frequency" placeholder="Enter your frequency" />
        </div>

        <div className="mb-5">
          <Label htmlFor="status">Your status</Label>
          <Input type="text" id="status" placeholder="Enter your status" />
        </div>

        {/* <div className="flex items-start mb-5">
        <div className="flex items-center h-5">
          <input id="remember" type="checkbox" value="" className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800" required />
        </div>
        <label for="remember" className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Remember me</label>
      </div> */}
        <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Submit</button>
      </Form>
    </main>
  )
}

export default CreateHabit
