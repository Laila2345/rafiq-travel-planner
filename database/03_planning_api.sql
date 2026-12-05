-- Calls the planning API (backend/) from Oracle APEX and stores the generated plan.
-- Prerequisites: the API must be reachable from the database (public URL, e.g. on Render),
-- and the host must be allowed by a network ACL (DBMS_NETWORK_ACL_ADMIN).

CREATE OR REPLACE PROCEDURE generate_trip_plan (
    p_trip_id  IN NUMBER,
    p_api_url  IN VARCHAR2 DEFAULT 'https://YOUR-API-HOST/api/plan'
) AS
    l_request   CLOB;
    l_response  CLOB;
    l_trip      user_trips%ROWTYPE;
BEGIN
    SELECT * INTO l_trip FROM user_trips WHERE trip_id = p_trip_id;

    SELECT JSON_OBJECT(
               'status'           VALUE l_trip.status,
               'budget'           VALUE l_trip.budget_range,
               'duration'         VALUE l_trip.duration,
               'activitiesPerDay' VALUE l_trip.activities_per_day,
               'transportation'   VALUE l_trip.transportation FORMAT JSON,
               'hotels'           VALUE CASE l_trip.include_hotels      WHEN 'Y' THEN 'true' ELSE 'false' END FORMAT JSON,
               'restaurants'      VALUE CASE l_trip.include_restaurants WHEN 'Y' THEN 'true' ELSE 'false' END FORMAT JSON,
               'activities'       VALUE CASE l_trip.include_activities  WHEN 'Y' THEN 'true' ELSE 'false' END FORMAT JSON,
               'selectedMatches'  VALUE l_trip.selected_matches FORMAT JSON,
               'selectedBudget'   VALUE l_trip.selected_budget
               RETURNING CLOB)
      INTO l_request
      FROM dual;

    apex_web_service.g_request_headers.delete;
    apex_web_service.g_request_headers(1).name  := 'Content-Type';
    apex_web_service.g_request_headers(1).value := 'application/json';

    l_response := apex_web_service.make_rest_request(
        p_url         => p_api_url,
        p_http_method => 'POST',
        p_body        => l_request
    );

    IF apex_web_service.g_status_code <> 200 THEN
        raise_application_error(-20001, 'Planning API error: HTTP ' || apex_web_service.g_status_code);
    END IF;

    INSERT INTO trip_plans (trip_id, plan_json, total_usd, within_budget, generated_by)
    VALUES (
        p_trip_id,
        l_response,
        JSON_VALUE(l_response, '$.budget.total' RETURNING NUMBER),
        CASE JSON_VALUE(l_response, '$.withinBudget') WHEN 'true' THEN 'Y' ELSE 'N' END,
        JSON_VALUE(l_response, '$.generatedBy')
    );
END generate_trip_plan;
/
