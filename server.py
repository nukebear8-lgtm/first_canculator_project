from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import math

app = Flask(__name__)
CORS(app)

@app.route("/calculate", methods=["POST"])
def calculate():

    data = request.json
    func = data["function"]

    xs = np.linspace(-10,10,500)
    ys = []

    for x in xs:
        try:
            y = eval(func)
        except:
            y = None
        ys.append(y)

    return jsonify({
        "x": xs.tolist(),
        "y": ys
    })

app.run(port=5000)
