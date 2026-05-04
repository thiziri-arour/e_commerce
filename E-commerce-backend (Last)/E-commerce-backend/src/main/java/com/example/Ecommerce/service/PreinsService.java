package com.example.Ecommerce.service;

import com.example.Ecommerce.model.Preins;
import com.example.Ecommerce.repository.PreinsRepository;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.mashape.unirest.http.Unirest;
import com.mashape.unirest.http.exceptions.UnirestException;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;



import com.mashape.unirest.http.HttpResponse;
import com.mashape.unirest.http.JsonNode;


@Service
public class PreinsService {
 

@Autowired
private  PreinsRepository preinsRepository;
public String createPreinsWithPayment(Preins preins) throws UnirestException, JsonProcessingException {
    Preins savedPreins = preinsRepository.save(preins);
    Map<String, Object> requestBody = new HashMap<>();
    Map<String, Object> item = new HashMap<>();
    Map<String, Object> meta = new HashMap<>();
    meta.put("idpre", savedPreins.getIdU());
    item.put("price", "01hy4khgr63wgp4y2gc7418n79");
    item.put("quantity", 1);
    requestBody.put("items", new Object[] { item });
    requestBody.put("metadata", meta);
    requestBody.put("success_url", "https://your-cool-website.com/payments/success");
    ObjectMapper objectMapper = new ObjectMapper();
    String requestBodyJson = objectMapper.writeValueAsString(requestBody);
    HttpResponse<JsonNode> response = Unirest.post("https://pay.chargily.net/test/api/v2/checkouts")
        .header("Authorization", "Bearer test_sk_Cmix6Ob1EDyazB0H31lAXbtu8nZIfysGUgWkuoEY")
        .header("Content-Type", "application/json")
        .body(requestBodyJson)
        .asJson();
    JsonNode responseBody = response.getBody();
    return responseBody.toString();
}
}