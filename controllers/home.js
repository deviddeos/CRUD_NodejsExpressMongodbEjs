import Student from "../models/studentSchema.js";


const home = async(req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit =5;
    try {
        const totalStudents = await Student.countDocuments();
        const totalPages = Math.ceil(totalStudents / limit);

        const records = await Student.find({}).skip((page-1) * limit).limit(limit).exec();
        res.render("index", {records, currentPage:page, totalPages});
    } catch (error) {
        console.log(error.message);
    }
}

const studentNewRecord = async (req, res) => {
    try {
        res.render('studentNewRecord');
    } catch (error) {
        console.log(error.message);
    }
}

const addNewRecord = async(req, res)=> {
    try {
        console.log(req.body)
        const record = await Student({
            name: req.body.name,
            email: req.body.email,
            city: req.body.city,
            contact: req.body.contact
        })

        if(record) {
            await record.save();
            // console.log("New Record Added");
            res.redirect('/');
        } else {
            console.log("new record not added");
            res.redirect('/newRecord');
        }
    } catch (error) {
        console.log(error);
    }
}

//edit student record :GET
const editStudentRecord = async(req, res)=> {
    try {
        const record = await Student.findById(req.params._id);
        // console.log(record);
        res.render('updateRecord', {record});
    } catch (error) {
        console.log(error.message, 'edit record control..');
    }
}

const updateRecord = async(req ,res)=> {
    try {
        await Student.findByIdAndUpdate(req.params.id, req.body, {'new':true});
        res.redirect('/');
    } catch (error) {
        console.log(error.message);
    }
}

const deleteRecord = async(req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.redirect('/');
    } catch (error) {
        console.log(error.message);
    }
}

const searchRecord = async (req, res) => {
    try {
        const searchQuery = req.body.search;
        const students = await Student.find({
            name: { $regex: searchQuery, $options: 'i' }
        });
        res.render('result', { students, searchQuery });
    } catch (error) {
        console.log(error.message);
    }
}


export{
    home, 
    studentNewRecord,
    addNewRecord,
    editStudentRecord,
    updateRecord,
    deleteRecord,
    searchRecord
}