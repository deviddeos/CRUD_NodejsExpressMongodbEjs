import express from 'express';
import { home, studentNewRecord, addNewRecord, editStudentRecord, updateRecord, deleteRecord, searchRecord } from '../controllers/home.js';
const route = express.Router();

route.get('/', home);
route.get('/newRecord', studentNewRecord );
route.post('/newRecord', addNewRecord);
route.get('/edit/:_id', editStudentRecord);
route.post('/updateRecord/:id', updateRecord);
route.post('/delete/:id', deleteRecord);
route.post('/search', searchRecord);

export default route;