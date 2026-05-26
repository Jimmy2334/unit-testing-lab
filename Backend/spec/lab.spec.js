const request = require("supertest");
const app = require("..");
const { clearDatabase } = require("../db.connection");

const req = request(app);

describe("lab testing:", () => {
  let userToken, userId, todoId, secondUserToken, secondUserId;

  beforeAll(async () => {
    // Create first user and get token
    let user1 = {
      name: "Ahmed",
      email: "ahmed@gmail.com",
      password: "abc123",
    };
    let res1 = await req.post("/user/signup").send(user1);
    userId = res1.body.data._id;
    let res2 = await req.post("/user/login").send(user1);
    userToken = res2.body.token;

    // Create todo for first user
    let res3 = await req
      .post("/todo")
      .send({ title: "Test Todo" })
      .set({ authorization: userToken });
    todoId = res3.body.data._id;

    // Create second user with no todos
    let user2 = {
      name: "Sara",
      email: "sara@gmail.com",
      password: "abc123",
    };
    let res4 = await req.post("/user/signup").send(user2);
    secondUserId = res4.body.data._id;
    let res5 = await req.post("/user/login").send(user2);
    secondUserToken = res5.body.token;
  });

  describe("users routes:", () => {
    // Note: user name must be sent in req query not req params
    it("req to get(/search) ,expect to get the correct user with his name", async () => {
      let res = await req.get("/user/search").query({ name: "Ahmed" });
      expect(res.status).toBe(200);
      expect(res.body.data.name).toBe("Ahmed");
      expect(res.body.data._id).toBe(userId);
    });

    it("req to get(/search) with invalid name ,expect res status and res message to be as expected", async () => {
      let res = await req
        .get("/user/search")
        .query({ name: "NonExistentUser" });
      expect(res.status).toBe(404);
      expect(res.body.message).toBeDefined();
    });

    it("req to delete(/) ,expect res status to be 200 and a message sent in res", async () => {
      let res = await req.delete("/user").set({ authorization: userToken });
      expect(res.status).toBe(200);
      expect(res.body.message).toBeDefined();
    });
  });

  describe("todos routes:", () => {
    it("req to patch(/) with id only ,expect res status and res message to be as expected", async () => {
      let res = await req
        .patch(`/todo/${todoId}`)
        .set({ authorization: userToken });
      expect(res.status).toBe(200);
      expect(res.body.message).toBeDefined();
    });

    it("req to patch(/) with id and title ,expect res status and res to be as expected", async () => {
      let res = await req
        .patch(`/todo/${todoId}`)
        .send({ title: "Updated Todo" })
        .set({ authorization: userToken });
      expect(res.status).toBe(200);
      expect(res.body.data.title).toBe("Updated Todo");
    });

    it("req to get( /user) ,expect to get all user's todos", async () => {
      let res = await req.get("/todo/user").set({ authorization: userToken });
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body.data)).toBe(true);
      expect(res.body.data.length).toBeGreaterThan(0);
    });

    it("req to get( /user) ,expect to not get any todos for user hasn't any todo", async () => {
      let res = await req
        .get("/todo/user")
        .set({ authorization: secondUserToken });
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body.data)).toBe(true);
      expect(res.body.data.length).toBe(0);
    });
  });

  afterAll(async () => {
    await clearDatabase();
  });
});
