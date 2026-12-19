-- Keep or Toss v1.1.0 — Dungeon Farm & FlipRadar Companion Module
-- Lightweight (<4 KB RAM), compatible with Retail (11.x / 12.x) & Classic (1.15.x)
-- Drop into KeepOrToss folder and add KeepOrToss_DungeonModule_v1.1.0.lua to KeepOrToss.toc

local ADDON_PREFIX = "|cffF59E0B[Keep or Toss]|r "
local FLIPRADAR_URL = "https://wow.guud.games/flipradar"

local DUNGEON_TIPS = {
    ["zul'farrak"] = {
        tier = "S",
        gph = "45-75g/h (Classic)",
        items = {
            "Mageweave Cloth -> FLIP (stack 20s)",
            "Troll BoE Greens/Blues -> FLIP (check mog/twink)",
            "Vendor Junk -> SAFE VENDOR",
        },
    },
    ["maraudon"] = {
        tier = "S",
        gph = "55-90g/h (Classic)",
        items = {
            "Ghost Mushroom / Blindweed -> KEEP (raid spike)",
            "Solid Stone / Mithril -> FLIP",
            "Boss Blues -> SAFE VENDOR",
        },
    },
    ["stratholme"] = {
        tier = "A",
        gph = "60-110g/h (Classic)",
        items = {
            "Righteous Orb -> FLIP (high-ticket)",
            "Runecloth -> KEEP / FLIP",
            "Rare BoE Patterns -> FLIP cross-realm",
        },
    },
    ["legacy"] = {
        tier = "A",
        gph = "18k-45k g/h (Retail)",
        items = {
            "Unique Transmog BoE Epics -> FLIP via Warband Bank",
            "Battle Pets & Recipes -> FLIP (check FlipRadar)",
            "Old Soulbound Gear -> SAFE VENDOR",
        },
    },
}

local function PrintDungeonHelp(query)
    query = (query or ""):lower():gsub("^%s+", ""):gsub("%s+$", "")
    if query == "" then
        print(ADDON_PREFIX .. "Dungeon Farm Companion (v1.1.0):")
        print("  |cff22C55E/kot dungeon zul'farrak|r  - S-Tier Classic cloth & BoEs")
        print("  |cff22C55E/kot dungeon maraudon|r    - S-Tier herbs & boss vendor")
        print("  |cff22C55E/kot dungeon stratholme|r  - A-Tier Righteous Orb farm")
        print("  |cff22C55E/kot dungeon legacy|r      - A-Tier Retail mog & BoE runs")
        print("  |cff6366F1Live Cross-Realm AH:|r " .. FLIPRADAR_URL)
        return
    end

    for key, data in pairs(DUNGEON_TIPS) do
        if key:find(query, 1, true) then
            print(ADDON_PREFIX .. "|cffFFFFFF" .. key:upper() .. "|r (Tier " .. data.tier .. " | " .. data.gph .. ")")
            for _, line in ipairs(data.items) do
                print("  - " .. line)
            end
            print("  |cff6366F1FlipRadar Cross-Realm:|r " .. FLIPRADAR_URL)
            return
        end
    end

    print(ADDON_PREFIX .. "No entry found for '" .. query .. "'. Try /kot dungeon for options.")
end

-- Subtle, zero-spam tooltip hook for non-soulbound Uncommon+ items
local function AttachFlipRadarTooltip(tooltip)
    if not tooltip or not tooltip.GetItem then return end
    local _, itemLink = tooltip:GetItem()
    if not itemLink then return end
    local _, _, quality, _, _, itemType, _, _, _, _, sellPrice = C_Item and C_Item.GetItemInfo(itemLink) or GetItemInfo(itemLink)
    if quality and quality >= 2 and sellPrice and sellPrice >= 50000 then
        -- 5g+ vendor value on uncommon+ gear: gentle hint to check cross-realm FlipRadar
        if itemType == "Armor" or itemType == "Weapon" or itemType == "Recipe" then
            tooltip:AddLine(" ")
            tooltip:AddLine("|cffF59E0BKeep or Toss:|r Check cross-realm spread @ |cff6366F1wow.guud.games/flipradar|r", 0.9, 0.9, 0.9, true)
        end
    end
end

if TooltipDataProcessor and TooltipDataProcessor.AddTooltipPostCall and Enum and Enum.TooltipDataType then
    TooltipDataProcessor.AddTooltipPostCall(Enum.TooltipDataType.Item, AttachFlipRadarTooltip)
end

SLASH_KOTDUNGEON1 = "/kotdungeon"
SlashCmdList["KOTDUNGEON"] = PrintDungeonHelp
