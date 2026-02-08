function StudentList() {
  return (
    <div>
      <h2>Student List</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Age</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Demo</td>
            <td>demo@gmail.com</td>
            <td>Java</td>
            <td>20</td>
            <td>
              <button>Edit</button>
              <button>Delete</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;
