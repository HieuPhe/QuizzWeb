import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getTopic } from "../../services/topicService";
import { getListQuestion } from "../../services/questionsService";
import {getCookie} from "../../helpers/cookie";
import { createAnswer } from "../../services/quizzService";
import "../../styles/Quizz.scss"
function Quizz() {
    const params = useParams();
    const [dataTopic, setDataTopic] = useState();
    const [dataQuestion, setDataQuestion] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchApi = async () => {
            const response = await getTopic(params.id);
            setDataTopic(response);
        }
        fetchApi();
    }, []);

    useEffect(() => {
        const fetchApi = async () => {
            const response = await getListQuestion(params.id);
            setDataQuestion(response);
        }
        fetchApi();
    }, []);



    const handleSubmit = async (e) => {
        e.preventDefault();

        let selectedAnswers = [];
        for (let i = 0; i < e.target.elements.length; i++) {
            if (e.target.elements[i].checked) {
                const name = e.target.elements[i].name;
                const value = e.target.elements[i].value;

                selectedAnswers.push({
                    questionId: parseInt(name),
                    answerIndex: parseInt(value)
                });
            }

        }

        let options = {
            userId: parseInt(getCookie("id")),
            topicId: parseInt(params.id),
            answers: selectedAnswers
        };
        const response = await createAnswer(options);
        if(response){
            navigate(`/result/${response.id}`);
        }
    }


    return (
        <>
            <h2>Bài Quizz chủ đề: {dataTopic && (<>{dataTopic.name}</>)}</h2>

            <div className="form-quizz">
                <form onSubmit={handleSubmit}>
                    {dataQuestion.map((item, index) => (
                        <div className="form-quizz__item" key={item.id}>
                            <p>Câu {index + 1}: {item.question}</p>
                            {item.answers.map((itemAns, indexAns) =>(
                                <div className="form-quizz__answer" key={indexAns}>
                                    <input type="radio" name={item.id} value={indexAns} id={`quizz-${item.id}-${indexAns}`} />
                                    <label htmlFor={`quizz-${item.id}-${indexAns}`} >{itemAns}</label>
                                </div>
                           ))}
                        </div>
                    ))}
                    <button type="submit">Nộp bài</button>
                </form>
            </div>
        </>
    )
}

export default Quizz;