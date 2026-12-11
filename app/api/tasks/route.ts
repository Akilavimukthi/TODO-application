type Task = {
  id: number;
  title: string;
};

let tasks: Task[] = [
  { id: 1, title: "Learn React" }
];

let nextId = 2;

export function GET() {
  return Response.json(tasks);
}

export async function POST(request: Request) {

  const data = await request.json().catch(() => null);

  if (
    typeof data?.title !== "string" ||
    data.title.trim() === ""
  ) {
    return Response.json(
      { error: "Title is required" },
      { status: 400 }
    );
  }

  const newTask: Task = {
    id: nextId++,
    title: data.title.trim()
  };

  tasks.push(newTask);

  return Response.json(tasks, { status: 201 });
}



export async function PUT(request: Request) {

  const data = await request.json().catch(() => null);

  if (
    typeof data?.title !== "string" ||
    data.title.trim() === "" ||
    !Number.isInteger(data.id)
  ) {
    return Response.json(
      { error: "Valid ID and title are required" },
      { status: 400 }
    );
  }

  const task = tasks.find(
    (task) => task.id === data.id
  );

  if (!task) {
    return Response.json(
      { error: "Task not found" },
      { status: 404 }
    );
  }

  task.title = data.title.trim();

  return Response.json(tasks);
}


export function DELETE(request: Request) {

  const { searchParams } = new URL(request.url);

  const id = Number(searchParams.get("id"));

  if (!Number.isInteger(id) || id <= 0) {
    return Response.json(
      { error: "Valid ID is required" },
      { status: 400 }
    );
  }

  const task = tasks.find(
    (task) => task.id === id
  );

  if (!task) {
    return Response.json(
      { error: "Task not found" },
      { status: 404 }
    );
  }

  tasks = tasks.filter(
    (task) => task.id !== id
  );

  return Response.json(tasks);
}