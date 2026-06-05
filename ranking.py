from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

def calculate_match(resume_text, job_description):
    tfidf = TfidfVectorizer().fit_transform([resume_text, job_description])
    return round(float(cosine_similarity(tfidf[0:1], tfidf[1:2])[0][0]) * 100, 2)
